const {styleText} = require('node:util');

function print():void{

    //console.log('My %s has %d ears', 'cat', 2);


    // const oranges = ['orange', 'orange'];
    // const apples = ['just one apple'];

    // oranges.forEach(fruit => {
    //     console.count(fruit);
    // });
    // apples.forEach(fruit => {
    //     console.count(fruit);
    // });

    // console.countReset('orange');

    // oranges.forEach(fruit => {
    //     console.count(fruit);
    // });

    //console.trace()
    // const function2 = () => console.trace();
    // const function1 = () => function2();
    // function1();

    //console.time, console.timeEnd
    // const doSomething = () => console.log('test');
    // const measureDoingSomething = () => {
    // console.time('doSomething()');
    // // do something, and measure the time it takes
    // doSomething();
    // console.timeEnd('doSomething()');
    // };
    // measureDoingSomething();


    //click me link
    console.log('\x1b]8;;https://www.example.com\x1b\\Click me!\x1b]8;;\x1b\\');
    // console.log(    
    //     styleText(['red'], 'This is red text ') +
    //     styleText(['green'], 'this is green text ') +
    //     styleText(['blue', 'underline'], 'this is blue underline text ') +
    //     styleText(['yellow', 'italic'], 'this is yellow italic text ') +
    //     styleText(['cyan', 'bgRed'], 'this is cyan text with red background ') +
    //     styleText(['magenta', 'strikethrough'], 'this is magenta strikethrough text ') +
    //     styleText(['white', 'bgBlue', 'bold'], 'this is white bold text with blue background ') +
    //     styleText(['black', 'bgYellow'], 'this is black text with yellow background ') +
    //     styleText(['green', 'bold'], 'and this is green bold text ') +
    //     'this is normal text'
    // );

    // Adding links (Note: Not all terminals support links)
// Unfortunately, styleText doesn't directly support links
// You might need to use ANSI escape codes or another library for this

// Switch options
const switchOptions = (option:string, text:string) => {
        switch (option) {
            case 'success':
                return styleText(['green'], text);
            case 'error':
                return styleText(['red'], text);
            case 'warning':
                return styleText(['yellow'], text);
            default:
                return styleText(['blue'], text);
        }
    };

    console.log(switchOptions('success', 'This is a success message'));
    console.log(switchOptions('error', 'This is an error message'));
    console.log(switchOptions('warning', 'This is a warning message'));

    // New awesome design
    console.log(styleText(['bgCyan'], '===================================='));
    console.log(styleText(['bgCyan'], '|') + styleText(['white'], '          My Awesome App          ') + styleText(['bgCyan'], '|'));
    console.log(styleText(['bgCyan'], '===================================='));
    console.log(styleText(['cyan'], '> ') + 'This is a message');
    console.log(styleText(['cyan'], '> ') + 'This is another message');
}

module.exports = {print};