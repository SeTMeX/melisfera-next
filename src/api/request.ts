import api from './axios';
import type { LoginDto, RegisterDto, RegisterResponse, UpdateProfileDto } from './types';

export async function Register(data: RegisterDto) {
  const response = await api.post<RegisterResponse>('/auth/register', data);
  return response.data;
}

export async function Login(data: LoginDto) {
  const response = await api.post<RegisterResponse>('/auth/login', data);
  return response.data;
}

export async function UpdateProfile(data: UpdateProfileDto) {
  const response = await api.patch('/user/profile', data);
  return response.data;
}

export async function DeleteAccount() {
  const response = await api.delete('/user/profile');
  return response.data;
}