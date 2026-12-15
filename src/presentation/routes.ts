import { Router } from 'express';

export class ApplicationRoutes {

  static get routes(): Router {

    const router = Router();

    router.get('/health', (_request, response) => {
      response.json({ status: 'ok' });
    });

    return router;
  }
}
