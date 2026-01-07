import api from "../../lib/api"
import { User } from "../users/user.entity";

// ユーザーとトークンを返す
export const authRepository = {
//  ユーザー登録処理
  async signup(name: string, email: string, password: string) : Promise<{ user: User; token: string }> {
  const ressult = await api.post("/auth/signup",  {
    name,
    email,
    password
  });
  const { user, token } = ressult.data;
  return { user: new User(user), token} ;
  },

  // ログイン処理
  async signin(email: string, password: string)  : Promise<{ user: User; token: string }> {
    const ressult = await api.post("/auth/signin",  {email, password});
    const { user, token } = ressult.data;
    return { user: new User(user), token} ;
  },

  async getCurrentUser(): Promise<User | undefined> {
    const ressult = await api.get("/auth/me");
   if(ressult.data == null) return undefined;

    return new User(ressult.data);
  }
};
