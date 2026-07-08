{
  "name": "dushyant-portfolio",
  "script": "app.js",
  "instances": 1,
  "exec_mode": "fork",
  "env": {
    "NODE_ENV": "production",
    "PORT": 3000
  },
  "max_memory_restart": "256M",
  "error_file": "./logs/err.log",
  "out_file": "./logs/out.log",
  "time": true
}
