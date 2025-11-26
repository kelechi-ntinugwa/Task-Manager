const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const createTask = async (req, res) => {
    const { title, description, status } = req.body;
    const userId = req.user.id;

    try {
        const task = await prisma.task.create({
            data: {
                title,
                description,
                status,
                userId,
            },
        });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create task' });
    }
};

const getTasks = async (req, res) => {
    const userId = req.user.id;
    const userRole = req.user.role;

    try {
        let tasks;
        if (userRole === 'admin') {
            tasks = await prisma.task.findMany({ include: { user: { select: { username: true } } } });
        } else {
            tasks = await prisma.task.findMany({ where: { userId } });
        }
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch tasks' });
    }
};

const updateTask = async (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;

    try {
        const task = await prisma.task.findUnique({ where: { id: parseInt(id) } });

        if (!task) return res.status(404).json({ error: 'Task not found' });

        if (task.userId !== userId && userRole !== 'admin') {
            return res.status(403).json({ error: 'Access denied' });
        }

        const updatedTask = await prisma.task.update({
            where: { id: parseInt(id) },
            data: { title, description, status },
        });
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update task' });
    }
};

const deleteTask = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    try {
        const task = await prisma.task.findUnique({ where: { id: parseInt(id) } });

        if (!task) return res.status(404).json({ error: 'Task not found' });

        if (task.userId !== userId && userRole !== 'admin') {
            return res.status(403).json({ error: 'Access denied' });
        }

        await prisma.task.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete task' });
    }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
