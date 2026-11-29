
type User = {
  id: string;
  email: string;
  role: "user" | "admin";
};

type CreateUserInput = {
  email: string;
  password: string;
};

const users = new Map<string, User>();

async function createUser(input: CreateUserInput): Promise<User> {
  // Check whether the email is already registered
  const existing = [...users.values()].find(
    (user) => user.email === input.email
  );

  if (existing) {
    throw new Error("Email already registered");
  }

  // Simulate password processing
  await new Promise((resolve) => setTimeout(resolve, 100));

  const user: User = {
    id: crypto.randomUUID(),
    email: input.email,
    role: "user",
  };

  users.set(user.id, user);

  return user;
}

async function getUser(id: string): Promise<User> {
  const user = users.get(id);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}

async function updateUserRole(
  requester: User,
  targetId: string,
  role: User["role"]
): Promise<User> {
  if (requester.role !== "admin") {
    throw new Error("Unauthorized");
  }

  const user = await getUser(targetId);

  user.role = role;

  users.set(user.id, user);

  return user;
}

async function register(input: CreateUserInput) {
  try {
    return await createUser(input);
  } catch (error) {
    console.log("Registration failed:", error);
    return null;
  }
}
