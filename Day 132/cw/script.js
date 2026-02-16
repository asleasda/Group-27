1) let arr = [1, 2, 3, 4, 5];


localStorage.setItem('myArray', JSON.stringify(arr));

console.log(localStorage.getItem('myArray'));

 2) function saveData() {
      
      const firstName = document.getElementById('firstName').value;
                   const lastName = document.getElementById('lastName').value;
      const age = document.getElementById('age').value;

      const userData = {
        firstName: firstName,
        lastName: lastName,
        age: age
      };

   
      localStorage.setItem('userData', JSON.stringify(userData));
      const storedData = localStorage.getItem('userData');
      const parsedData = JSON.parse(storedData);

      console.log('შენახული მონაცემები:', parsedData);
    }