
// One Approach of Creating Elements which is very hard

// const element1=React.createElement(
//     "h1",
//     {
//         id: "title"
//     },
//     "Haseeb"    
// );

// const parent = ReactDOM.createRoot(document.getElementById('root'))

// parent.render(element1)



/*This led to the discovery of JSX: JAVASCRIPT XML which is not HTML but an HTML look alike.

But we can't run JSX code as it is we need BABEL

BABEL-->JavaScript Compiler imported to run and understand jsx and covert it into react Elements.

Workflow:  JSX Elements --Babel--> React --Dom-->Real HTMl Element*/

const element1 = <h1 id="haseeb">Khan</h1>;
const element2 = (   //For multi line use this element
    <div>
        <h1>Hello g</h1>
        <h2>Hi..</h2>
    </div>
);

//We can not use more than one tag separately we have to wrap them  like <></>
const element3=(
    <>                           
    <h1>Hi</h1>
    <h2>Hello</h2>
    </>
)

const root = ReactDOM.createRoot(
    document.getElementById('root')
);

root.render(element3);


//React Component

function App(name)
{
    return(
        <>
        <h1>Hello G {name} </h1> {/*Will Return the argument as JS expression*/}
        </>
    )
}

/*Inside the { } we can
   i) Write numbers and expression like 10+20 it will return 30
  ii) Strings
 iii) True or False but they are not displayed on screen
  iv) Numm underfined they are also not displayed
   v) Arrays they are displayed by breaking into original elements [10,20,30]-->displayed as 102030
  vi) Objects gives error because JS doesnot know how to display object on UI.  */

const age=10;
const element4=<h1>Hello {age>12 ? "Adult" : "Kid" }</h1> //Js expression returns a single value

const element5=<h1>Hello { <h2>Hi</h2>} </h1>//valid

const element6=<h1>Hello {isLoggedIn? <h2>LoggedIn</h2> : <h2>Please Login ...</h2> }</h1> //Js expression returns a single value

const courses=["HTML","CSS","Js","React"];

const element7=(
    <ul>
        {courses.map(course=><li>{course}</li>)}
    </ul>
)


//React functions need to be capital because they have to be called and determined 
//separately from tags but tags and fucntion call are same so they must be capital

function App(props){     //Props-->Recieves different attributes
    return(
        <>
            <h1>Hello {props.name}</h1>
            <h2>You are {props.age} Years old.</h2>
        </>
    )
}
const element8=<App name="Rohit" age={30}></App>


//Style is the only object which can be passed inside {}.
const element9=<h1 id="title" className="first" style={{backgroundcolor: "Orange", color: "white"}}>Hi</h1>

root.render(App());
root.render(<App/>);