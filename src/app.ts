import { environment } from './config/environment.js';
import { ApplicationRoutes } from './presentation/routes.js';
import { Server } from './presentation/server.js';

function main() {

  const server = new Server({
    port: environment.PORT,
    publicPath: environment.PUBLIC_PATH,
    routes: ApplicationRoutes.routes,
  });
  server.start();
}

main();
