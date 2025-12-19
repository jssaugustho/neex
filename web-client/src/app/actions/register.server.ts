"use server";

import {
  getSession,
  iConfig,
  iFingerprint,
} from "@/app/actions/getSession.server";

type iRegister = {
  email: string;
  name: string;
  lastName: string;
  phone: string;
  passwd: string;
  confirmPasswd: string;
  gender: string;
};

// Função para verificar se o e-mail já está cadastrado
const checkEmailAvailability = (email: string, locale: string) => {
  return User.getUserByEmail(email, locale)
    .then(() => {
      return false;
    })
    .catch(() => {
      return true;
    });
};

const checkPhoneAvailability = (phone: string) => {
  return Prisma.user
    .findUnique({
      where: {
        phone,
      },
    })
    .then(() => {
      return false;
    })
    .catch(() => {
      return true;
    });
};

// A função principal para criar o novo usuário
export async function createUserAction(
  props: {
    email: string;
    name: string;
    lastName: string;
    phone: string;
    passwd: string;
    gender: "Male" | "Female" | "Other";
  },
  fingerprint: iFingerprint,
): Promise<iRegister> {
  let config = await getSession(fingerprint);

  // Validando os dados com o schema Zod
  const validation = userValidationSchema.safeParse({
    email: props.email,
    name: props.name,
    lastName: props.lastName,
    phone: props.phone,
    passwd: props.passwd,
    gender: props.gender,
  });

  if (!validation.success) {
    // Retorna um erro se a validação falhar
    return {
      status: "UserError",
      message: "Parâmetros incorretos.",
    };
  }

  // Verificando a disponibilidade do email
  if (!checkEmailAvailability(props.email, "pt-BR"))
    return {
      status: "UserError",
      message: "Email em uso.",
    };

  if (!checkPhoneAvailability(props.phone))
    return {
      status: "UserError",
      message: "Celular em uso.",
    };

  let user = await User.createNewUser(
    config.session,
    props.email,
    props.name,
    props.lastName,
    props.phone,
    props.passwd,
    props.gender,
    false,
  );

  return {
    status: "Ok",
    message: "Usuário criado.",
    data: user,
  };
}
