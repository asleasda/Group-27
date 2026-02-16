import { useState } from 'react'
import chalk from 'chalk'
import figlet from 'figlet';
import moment from 'moment';


function App() {



console.log(chalk.green('burritonanan'));
console.log(chalk.red('dunno what to type!'));



figlet('Nika', function (err, data) {
  if (err) {
    console.log('blablabla');
    console.dir(err);
    return;
  }
  console.log(data);
});


}


const now = moment().format('YYYY-MM-DD HH:mm');
console.log(now);

export default App
