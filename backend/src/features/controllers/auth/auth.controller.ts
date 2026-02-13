import { jwt } from "@elysiajs/jwt";
import Elysia, { t } from "elysia";
import { AuthService } from "../../services/auth/auth.service";
import { AuthResponseSchema, LoginSchema } from "../../services/auth/auth.schema";

export const AuthController = new Elysia()
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET || 'secret'
        })
    )
    .post(
        "/auth/login",
        async ({ body, jwt, set }) => {
            try {
                const user = await AuthService.login(body);
                
                const token = await jwt.sign({
                    id: user.id,
                    role: user.role
                });

                return {
                    token,
                    user: {
                        id: user.id,
                        username: user.username,
                        firstname: user.firstname,
                        lastname: user.lastname,
                        role: user.role,
                    }
                };
            } catch (error: any) {
                set.status = 401;
                return { message: error.message };
            }
        },
        {
            body: LoginSchema,
            response: {
                200: AuthResponseSchema,
                401: t.Object({ message: t.String() })
            },
            summary: "Login",
            tags: ["Auth"]
        }
    );