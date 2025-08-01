import './App.css'
import FirstQuestion from './Q1-states'
import Second from './Q1.1-states'
// import ToodoList from './Q2-todo-state'
import TodoList from './Q2-todostate'

function App() {
  

  return (
    <>
      <div>
        <FirstQuestion/>
        <hr/>
<Second/>
{/* <ToodoList/> */}
<br/>
<hr/>
<TodoList/>
       </div>
    </>
  )
}

export default App









//  const handleSubmit = () => {
//         if (name&& age &&roll){
// setAllData([...allData,{name,age}]);
        
//         setName('');
//         setAge('');
//         setRoll('');
//         setShowData(false);
//     }
// };