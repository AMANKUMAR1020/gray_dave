import { NextFunction } from "express";

type LogEntry = {
  id: number;
  method: string;
  path: string;
  time: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'LOG';
  message: string;
  status?: number;
};

const logHistory: LogEntry[] = [];
const logClients = new Set<Response>();
let nextLogId = 1;

function addLog(method:string, path: string, message: string, time: string, level:'INFO' | 'WARN' | 'ERROR' | 'LOG' , status?: number) {
  // Avoid exposing development OTPs in the browser log panel.

  // const safeMessage = message.replace(/(\[DEV\]\s*OTP for .*?:)\s*\S+/gi,'$1 [REDACTED]');

  logHistory.push({
    id: nextLogId++,
    method,
    path,
    time,
    level,
    message,/*safeMessage,*/
    status
  });

}

// Log HTTP requests and response statuses.
export const logger = (req: Request, res: Response, next: NextFunction) => {
  
  const customMsg = "you can add custom message here";
  const code = req.statusCode;

  const level: 'INFO' | 'WARN' | 'ERROR' | 'LOG' = code > 200 && code < 204  ? 
              'INFO' : code >= 400 && code < 500 ? 
              'WARN' : code >= 500 ? 
              'ERROR' : 'LOG';

  res.on('finish', () => {addLog(req.method, req.path, customMsg, new Date().toLocaleTimeString(), level , code);});

  next();
};

// Browser live log stream.
export const serverHealth = async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  logClients.add(res);

  res.write(': connected\n\n');

  req.on('close', () => {
    logClients.delete(res);
  });
};



// Recent log history.
// app.get('/logs/history', (req, res) => {
//   res.json(logHistory);
// });


// Health check.
// app.get('/health', (req, res) => {
//   res.json({
//     status: 'ok',
//     message: 'Auth server is running',
//     timestamp: new Date().toISOString(),
//   });
// });













// type LogEntry = {
//   id: number;
//   time: string;
//   level: string;
//   message: string;
//   status?: number;
// };

// const logHistory: LogEntry[] = [];
// const logClients = new Set<Response>();
// let nextLogId = 1;

// function addLog(
//   message: string,
//   level = 'info',
//   status?: number
// ) {
//   // Avoid exposing development OTPs in the browser log panel.
//   const safeMessage = message.replace(
//     /(\[DEV\]\s*OTP for .*?:)\s*\S+/gi,
//     '$1 [REDACTED]'
//   );

//   const entry: LogEntry = {
//     id: nextLogId++,
//     time: new Date().toLocaleTimeString(),
//     level,
//     message: safeMessage,
//     ...(status !== undefined ? { status } : {}),
//   };

//   logHistory.push(entry);

//   if (logHistory.length > 300) {
//     logHistory.shift();
//   }

//   for (const client of logClients) {
//     client.write(`data: ${JSON.stringify(entry)}\n\n`);
//   }
// }

// // Capture server console output without logging request bodies.
// for (const level of ['log', 'info', 'warn', 'error'] as const) {
//   const original = console[level].bind(console);

//   console[level] = (...args: unknown[]) => {
//     original(...args);

//     addLog(
//       args.map((arg) =>
//         arg instanceof Error ? arg.message : String(arg)
//       ).join(' '),
//       level === 'warn' || level === 'error' ? level : 'info'
//     );
//   };
// }

// // Log HTTP requests and response statuses.
// app.use((req: Request, res: Response, next: NextFunction) => {
//   const started = Date.now();

//   res.on('finish', () => {
//     addLog(
//       `${req.method} ${req.path} ${res.statusCode} (${Date.now() - started}ms)`,
//       res.statusCode >= 400 ? 'error' : 'info',
//       res.statusCode
//     );
//   });

//   next();
// });

// // Browser live log stream.
// app.get('/__logs', (req, res) => {
//   res.setHeader('Content-Type', 'text/event-stream');
//   res.setHeader('Cache-Control', 'no-cache, no-transform');
//   res.setHeader('Connection', 'keep-alive');
//   res.flushHeaders();

//   logClients.add(res);

//   res.write(': connected\n\n');

//   req.on('close', () => {
//     logClients.delete(res);
//   });
// });

// // Recent log history.
// app.get('/__logs/history', (_req, res) => {
//   res.json(logHistory);
// });

// // Browser interface.
// app.get('/', (_req, res) => {
//   // res.sendFile('/public/index.html');
//   res.sendFile(process.cwd() + '/public/index.html');
// });

// // Health check.
// app.get('/health', (_req, res) => {
//   res.json({
//     status: 'ok',
//     message: 'Auth server is running',
//     timestamp: new Date().toISOString(),
//   });
// });
