import prisma from "../prisma/client.js";
export const getProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await prisma.user.findUnique({
      where: { username },
      // Without include, Prisma fetches the user but ignores the links relationship —
      // even though it exists in the schema. It only fetches the columns directly on the User table.
      // include: { links: true } tells Prisma — "also fetch all the related links for this user."
      include: { links: true },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      username: user.username,
      bio: user.bio,
      avatar: user.avatar,
      links: user.links,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { links, bio, avatar } = req.body;
    const user = await prisma.user.update({
      where: { id: req.userId },
      include: { links: true },
      data: {
        bio,
        avatar,
        links: {
          deleteMany: {},
          create: links,
        },
      },
    });
    res.status(200).json({
      message: "Updated successfully",
      user: {
        bio: user.bio,
        avatar: user.avatar,
        links: user.links,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userId = req.userId;

    const deletedUser = await prisma.user.delete({
      where: { id:userId }
    });

    res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser
    });

  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "User not found"
      });
    }

    console.log(error);
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { links: true },
    });

    res.status(200).json({
      message: "Users fetched successfully",
      users,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};