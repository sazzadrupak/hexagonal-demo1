import { Router } from 'express';
import { RegisterUser } from '../../core/use-cases/RegisterUser';
import { UserRepositoryMongo } from '../../adapters/repositories/UserRepositoryMongo';
import { BcryptPasswordService } from '../../adapters/services/BcryptPasswordService';

const router = Router();
const userRepository = new UserRepositoryMongo();
const passwordService = new BcryptPasswordService();
const registerUser = new RegisterUser(userRepository, passwordService);

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await registerUser.execute({ name, email, password });
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;