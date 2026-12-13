// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;

// //method-1
// // app.get('/',(req,res)=>{
// //     res.send("hello Aman");
// // })

// //method-2
// // app.get('/',(req,res)=>{
// //     res.sendFile('./views/index.html',{root:__dirname});
// // })

// //method-3
// app.get('/',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;

// app.get('/',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// app.get('/new-pages.html',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','new-pages.html'));
// })

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;

// //1
// // app.get('^/$|/index.html',(req,res)=>{
// //     res.sendFile(path.join(__dirname,'views','index.html'));
// // })
// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// //1
// // app.get('/new-page.html',(req,res)=>{
// //     res.sendFile(path.join(__dirname,'views','new-page.html'));
// // })
// app.get('/new-page(.html)?',(req,res)=>{
//    //(.html)? <- no need to write .html
//     res.sendFile(path.join(__dirname,'views','new-page.html'));
// })

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;
// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })
// app.get('/new-page(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','new-page.html'));
// })
// app.get('/old-page(.html)?',(req,res)=>{
//     res.redirect(301,'/new-page.html');//302 by default
// })

// app.get('/*',(req,res)=>{
//     res.status(404).sendFile(path.join(__dirname,'views','404.html'));
// })
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;
// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })
// app.get('/new-page(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','new-page.html'));
// })

// //Route handler
// app.get('/hello(.html)?',(req,res,next)=>{
//     console.log('attempted to load hello.html');
//     next();
// },(req,res)=>{
//     res.send('Hello World');
// });
// app.get('/*',(req,res)=>{
//     res.status(404).sendFile(path.join(__dirname,'views','404.html'));
// })
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;
// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// const one =(req,res,next)=>{
//     console.log('one');
//     next();
// }
// const two =(req,res,next)=>{
//     console.log('two');
//     next();
// }
// const three =(req,res)=>{
//     console.log('three');
//     res.send('Finished!');
// }

// app.get('/chain(.html)?',[one, two,three]);

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// const express = require("express");
// const app = express();
// const path = require('path');

// const PORT = process.env.PORT || 3500;

// //built-in middleware to handle urlencoded data
// //in other words,form data:
// //'content-type: application x-www-form-urlencoded'
// app.use(express.urlencoded({ extended: false}));

// //built-in middleware for json
// app.use(express.json());

// //serve static files
// app.use(express.static(path.join(__dirname,'/public')));

// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// const one =(req,res,next)=>{
//     console.log('one');
//     next();
// }
// const two =(req,res,next)=>{
//     console.log('two');
//     next();
// }
// const three =(req,res)=>{
//     console.log('three');
//     res.send('Finished!');
// }
// app.get('/chain(.html)?',[one, two,three]);
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// const express = require("express");
// const app = express();
// const path = require('path');
// const logEvents = require('./middleware/logEvents');
// const PORT = process.env.PORT || 3500;

// // //custom middleare logger
// // app.use((req,res,next)=>{
// //     console.log(`${req.method} ${req.path}`)
// //     next();
// // });

// //custom middleare logger
// app.use((req,res,next)=>{
//     logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`,'reqLog.txt');
//     console.log(`${req.method} ${req.path}`)
//     next();
// });

// //built-in middleware to handle urlencoded data
// //in other words,form data:
// //'content-type: application x-www-form-urlencoded'
// app.use(express.urlencoded({ extended: false}));

// //built-in middleware for json
// app.use(express.json());

// //serve static files
// app.use(express.static(path.join(__dirname,'/public')));
// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// const express = require("express");
// const app = express();
// const path = require('path');
// const cors = require('cors');
// //const logEvents = require('./middleware/logEvents');
// const {logger} = require('./middleware/logEvents');
// const PORT = process.env.PORT || 3500;
// //custom middleare logger
// app.use(logger);

// //Cross Origin Resource Sharing
// const whitelist =['https://www.yoursite.com'
// ,'http://127.0.0.1:5500'
// ,'http://localhost:3500'];
// const corsOptions = {
//     origin:(origin,callback)=>{
//         if(whitelist.indexOf(origin)!== -1 || !origin){
//             callback(null,true)
//         }else{
//             callback(new Error('Not allowed by CORS'));
//         }
//     },
//     optionSuccessStatus:200
// }
// app.use(cors(corsOptions));
// //app.use(cors());

// app.use(express.urlencoded({ extended: false}));
// app.use(express.json());
// app.use(express.static(path.join(__dirname,'/public')));
// app.get('^/$|/index(.html)?',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','index.html'));
// })

// app.get('/*',(req,res)=>{
//     res.status(404).sendFile(path.join(__dirname,'views','404.html'));
// })
// app.use(function(err,req,res,next){
//     console.error(err.stack)
//     res.status(500).send(err.message);
// })
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



const express = require("express");
const app = express();
const path = require('path');
const cors = require('cors');
const {logger} = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');
const PORT = process.env.PORT || 3500;
//custom middleare logger
app.use(logger);

//Cross Origin Resource Sharing
const whitelist =['https://www.yoursite.com'
,'http://127.0.0.1:5500'
,'http://localhost:3500'];
const corsOptions = {
    origin:(origin,callback)=>{
        if(whitelist.indexOf(origin)!== -1 || !origin){
            callback(null,true)
        }else{
            callback(new Error('Not allowed by CORS'));
        }
    },
    optionSuccessStatus:200
}
app.use(cors(corsOptions));
//app.use(cors());

app.use(express.urlencoded({ extended: false}));
app.use(express.json());
app.use(express.static(path.join(__dirname,'/public')));
app.get('^/$|/index(.html)?',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','index.html'));
})

app.all('*',(req,res)=>{
    res.status(404);
    if(req.accepts('http')){
        res.sendFile(path.join(__dirname,'view','404.html'))
    }else if(req.accepts('json')){
        res.json({error:'404 NOt Found'})
    }else {
        res.type('txt').send('404 Not Found');
    }
});
// app.get('/*',(req,res)=>{
//     res.status(404).sendFile(path.join(__dirname,'views','404.html'));
// })

app.use(errorHandler);
// app.use(function(err,req,res,next){
//     console.error(err.stack)
//     res.status(500).send(err.message);
// })
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
