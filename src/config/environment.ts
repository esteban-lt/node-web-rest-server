import 'dotenv/config';
import environmentVariables from 'env-var';

export const environment = {
  PORT: environmentVariables.get('PORT').required().asPortNumber(),
  PUBLIC_PATH: environmentVariables.get('PUBLIC_PATH').default('public').asString(),
};
