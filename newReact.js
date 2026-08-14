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

 // 08/13/26 refresh to react Navbar creation ------------ Week 1 -------------
export const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li className="nav-item">
          <a href="#">Dashboard</a>
        </li>
        <li className="nav-item">
          <a href="#">Widgets</a>
        </li>
        <li className="nav-item">
          <button aria-expanded="false">Apps</button>
          <ul className="sub-menu" aria-label="Apps">
            <li><a href="#">Calendar</a></li>
            <li><a href="#">Chat</a></li>
            <li><a href="#">Email</a></li>
          </ul>
        </li>
      </ul>
    </nav>
  );
};

//-------Footer
export const Footer=()=>{
  return(
    <footer className="footer">

    <ul >
      <li className="nav-item">
        <a href="#">Contact Us</a>
      </li>
      <li className="nav-item">
        <a href="#">Follow Our Socials</a>
      </li>
    </ul>
    <ul >
      <li className="nav-item">
        <a href="#">Volunteer</a>
      </li>
      <li className="nav-item"></li>
    </ul>
    <ul >
      <li className="nav-item"></li>
      <li className="nav-item"></li>
    </ul>
    <p> ©</p>

    </footer>
  );
}