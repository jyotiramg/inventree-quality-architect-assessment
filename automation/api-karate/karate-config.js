function fn() {
  var env = karate.env; // get system property 'karate.env'
  karate.log('karate.env system property was:', env);
  
  if (!env) {
    env = 'dev';
  }
  
  var config = {
    env: env,
    baseUrl: 'http://localhost:8000/api',
    apiUser: 'admin',
    apiPassword: 'inventree'
  };

  if (env == 'staging') {
    config.baseUrl = 'https://staging.inventree.example.com/api';
  } else if (env == 'prod') {
    config.baseUrl = 'https://inventree.example.com/api';
  }

  // Set default timeouts and SSL verification configuration
  karate.configure('connectTimeout', 5000);
  karate.configure('readTimeout', 5000);
  karate.configure('ssl', true);

  // Set default authorization (HTTP Basic Authentication)
  var tempAuth = config.apiUser + ':' + config.apiPassword;
  var Base64 = Java.type('java.util.Base64');
  var encodedAuth = Base64.getEncoder().encodeToString(tempAuth.getBytes('utf-8'));
  
  karate.configure('headers', { 
    Authorization: 'Basic ' + encodedAuth,
    Accept: 'application/json',
    'Content-Type': 'application/json'
  });

  return config;
}
