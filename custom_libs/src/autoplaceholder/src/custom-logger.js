
//logging with filename, linenumber and colors to a better syntax info
function log(msg, level, __index) {
	let x = {};
	if (parseInt(__index) > 0) {
		x.__file = __stack[__index].getFileName();
		x.__line = __stack[__index].getLineNumber();
		x.__function = __stack[__index].getFunctionName() || __stack[__index].getMethodName();
	} else {
		x.__file = __file;
		x.__line = __line;
		x.__function = __function;
	}
	let separator = __dirname.indexOf('/') == -1 ? '\\' : '/';
	let basedir = __dirname.replace('src', '');
	let file = x.__file.replace(basedir, '.'+ separator);
	let lvl = (level=='error') ? chalk.bgRed.bold('  ERROR  ') : (level=='warning') ? chalk.bgKeyword('orange')('  WARNING  ') : '';

    if (level == 'raw') 
    	console.log(msg);
    else if (typeof msg == 'object') {
    	console.log(`${lvl}${chalk.bgGreen('  '+ file +':'+ x.__line +'  ')}${chalk.bgCyan('  fn:'+ x.__function +'  ')} `);
    	console.log(msg);
    } else 
    	console.log(`${lvl}${chalk.bgGreen('  '+ file +':'+ x.__line +'  ')}${chalk.bgCyan('  fn:'+ x.__function +'  ')} ${chalk.keyword('orange')(`${msg}`)} `);
}
