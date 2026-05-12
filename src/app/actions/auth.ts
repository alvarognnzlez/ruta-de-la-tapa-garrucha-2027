'use server';

import pb from '@/lib/pocketbase';

export async function registerUser(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const phone = formData.get('phone') as string;

  if (!email || !password) {
    return { error: 'El email y la contraseña son obligatorios.' };
  }

  try {
    // Intentar crear el usuario en la colección nativa 'users' de PocketBase
    // PocketBase hace el hashing de contraseñas, validación de emails y persistencia en 1 paso!
    await pb.collection('users').create({
      email: email,
      password: password,
      passwordConfirm: password,
      telefono: phone || null,
      emailVisibility: true,
    });

    return { success: true, message: '¡Registro completado! Ya puedes entrar en tu pasaporte.' };
  } catch (error: any) {
    console.error('Error PocketBase Registro:', error.data || error);
    
    // Capturar errores comunes
    const responseData = error.data || {};
    if (responseData.data?.email?.code === 'validation_not_unique') {
      return { error: 'Ya existe una cuenta registrada con este email.' };
    }
    if (responseData.data?.password?.code === 'validation_min_length') {
      return { error: 'La contraseña debe tener al menos 8 caracteres.' };
    }
    
    return { error: 'Error al procesar el registro. Por favor, inténtalo de nuevo.' };
  }
}

export async function loginUser(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'El email y la contraseña son obligatorios.' };
  }

  try {
    // 1. Autenticarnos internamente como Administrador en el servidor para poder buscar en la DB de forma segura
    // Esto se ejecuta solo en el servidor, el cliente nunca verá estas credenciales.
    await pb.collection('_superusers').authWithPassword('admin@admin.com', '1234567890');

    // 2. Verificar si el email existe físicamente en la base de datos
    try {
      await pb.collection('users').getFirstListItem(`email="${email}"`);
    } catch (err: any) {
      if (err.status === 404) {
        // Desloguear admin para limpiar estado de la instancia singleton
        pb.authStore.clear(); 
        return { error: 'Este usuario no está registrado. Regístrate para continuar.' };
      }
      throw err;
    }

    // Limpiamos el token de administrador antes de autenticar al usuario real
    pb.authStore.clear();

    // 3. Proceder con la autenticación normal del usuario
    const authData = await pb.collection('users').authWithPassword(email, password);

    if (!authData.token) {
      return { error: 'No se pudo iniciar sesión.' };
    }

    return { success: true, message: '¡Has iniciado sesión correctamente!' };
  } catch (error: any) {
    console.error('Error PocketBase Login:', error.data || error);
    pb.authStore.clear(); // Limpieza final por seguridad en caso de fallo
    return { error: 'La contraseña introducida es incorrecta.' };
  }
}

export async function requestPasswordReset(formData: FormData) {
  const email = formData.get('email') as string;

  if (!email) {
    return { error: 'Por favor, introduce tu correo electrónico.' };
  }

  try {
    // PocketBase se encarga de todo: verifica el email y genera el token seguro de recuperación.
    // Nota: Por seguridad, PocketBase siempre devuelve éxito aunque el email no exista, 
    // pero nosotros lo enviaremos y daremos feedback amigable.
    await pb.collection('users').requestPasswordReset(email);
    
    return { 
      success: true, 
      message: 'Si el correo está registrado, te habremos enviado las instrucciones de recuperación.' 
    };
  } catch (error: any) {
    console.error('Error Solicitando Reset:', error.data || error);
    return { error: 'No se ha podido procesar tu solicitud en este momento.' };
  }
}
