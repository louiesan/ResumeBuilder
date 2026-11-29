import bcrypt from "bcryptjs";

export async function hashPassword(passaword: string) {
  const genSalt = await bcrypt.genSalt(10);

  const PasswordHashed = await bcrypt.hash(passaword, genSalt);

  return PasswordHashed;
}

export async function comparePassword(
  password: string,
  hashedPassword = "$2b$10$9btuRjCf/ddGsHG9qCIABuS616GHRHDekz8Ub1tKVrgQu.OjEYnWe",
) {
  let isMatch;
  return (isMatch = await bcrypt.compare(password, hashedPassword));
}
