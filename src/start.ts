import { createStart } from "@tanstack/react-start";
import { attachSupabaseAuth } from "./integrations/supabase/auth-attacher";
import { errorMiddleware, csrfMiddleware } from "./lib/error-capture";

export const startInstance = createStart(() => ({
  requestMiddleware: [attachSupabaseAuth, errorMiddleware, csrfMiddleware],
}));
