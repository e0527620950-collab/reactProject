export const JSXRules = () => {


    const fruits = [
        'strawberry',
        'apple',
        'peach',
        'pear',
        'plum',
        'grape',
    ]


const func1 = () => {
          console.log('aaa');}
func1()



  const f1 = () => {
      console.log('f1');
  }
  f1()





     const f2 = (x, y) => {
     console.log(x * y);
 }

 f2(2,7)

  const f3 = x => {
     console.log(x * x);
  }

f3(5)

const f4 = () => console.log('f4');
f4()






      return <>

   
        {/* <ul>
              <li>{fruits[0]}</li> 
              <li>{fruits[1]}</li> 
              <li>{fruits[2]}</li> 
              <li>{fruits[3]}</li> 
        </ul> */}


        {/* {fruits.map((item, index) => <li key={index}>{index} - {item}</li>)} */}


        {/* {fruits.map(function func(x) {
            return <li>{x}</li>
        })} */}



        {/* {fruits.map(x => <li>{x}</li>)} */}


         




    </>
}