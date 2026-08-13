console.log("what up lame!!");

const JSX = <div  className = "getBack">
    {/*you should not talk about random peoples momma */}
    (<h1>yooo momma</h1>
    <p>is very</p>
    <li>awfully</li>
    <li>strangly</li>
    <li>Tastful</li>)
</div>
// how to render to the ReactDOM
ReactDOM.render(JSX,document.getElementById("gethBack"));

const MyComponent = function() {
    // Change code below this line
    return (
      <div>
      <p>some string of text here!!</p>
      </div>
    );
  
  
    // Change code above this line
  }


  //add arrays in react
  const List = (props) => {
    { /* Change code below this line */ }
    return <p>{props.tasks.join(", ")}</p>
    { /* Change code above this line */ }
  };
  
  class ToDo extends React.Component {
    constructor(props) {
      super(props);
    }
    render() {
      return (
        <div>
          <h1>To Do Lists</h1>
          <h2>Today</h2>
          { /* Change code below this line */ }
          <List tasks={["Code", "Cook", "Clean"]} />
          <h2>Tomorrow</h2>
          <List tasks={["Code", "Be Great", "Pray"]} />
          { /* Change code above this line */ }
        </div>
      );
    }
  };

 // default props 
 List.defaultProps = {task:'none'};

 // 08/13/26 refresh to react Navbar creation
 export const Navbar = () => {
  return (
    <nav className="navbar">
      
    </nav>
  );
};