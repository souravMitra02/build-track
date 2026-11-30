import bcrypt from "bcryptjs";

// Password Hash
export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);

  return bcrypt.hash(password, salt);
}

// Password Check
export async function comparePassword(
  password: string,
  hashedPassword: string
) {
  return bcrypt.compare(password, hashedPassword);
}