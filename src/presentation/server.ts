import express, { type ErrorRequestHandler, type Router } from 'express';
import path from 'path';

interface Options {
  port: number;
  publicPath: string;
  routes: Router;
}

export class Server {

  private application = express();
  private readonly port: number;
  private readonly publicPath: string;
  private readonly routes: Router;

  constructor(options: Options) {

    const { port, publicPath = 'public', routes } = options;
    this.port = port;
    this.publicPath = path.resolve(process.cwd(), publicPath);
    this.routes = routes;
  }

  start() {

    this.application.use(express.json());
    this.application.use(express.urlencoded({ extended: true }));

    this.application.use(express.static(this.publicPath));

    this.application.use('/api', this.routes);
    this.application.use('/api', (request, response) => {
      response.status(404).json({ error: `Route ${request.method} ${request.originalUrl} not found` });
    });

    this.application.get('/{*splat}', (request, response, next) => {

      if (path.extname(request.path)) return next();

      response.sendFile(path.join(this.publicPath, 'index.html'));
    });

    const errorHandler: ErrorRequestHandler = (error, _request, response, next) => {

      if (response.headersSent) return next(error);

      const status: number = error?.status ?? error?.statusCode ?? 500;
      if (status >= 500) console.error(error);

      const message = status < 500 && error?.expose ? error.message : 'Internal server error';
      response.status(status).json({ error: message });
    };
    this.application.use(errorHandler);

    this.application.listen(this.port, () => {

      console.log(`Server running on port ${this.port}`);
    });
  }
}
