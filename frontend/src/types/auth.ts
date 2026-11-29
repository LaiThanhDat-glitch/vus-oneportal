export type UserRole = "student" | "teacher" | "staff";

export type PortalUser = {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
};

export type LoginResponse = {
  access_token: string;
  token_type?: string;
  user: PortalUser;
};

export type RegisterPayload = {
  full_name: string;
  email: string;
  password: string;
};

export type ForgotPasswordResponse = {
  message: string;
};
