const element1 = React.createElement(
    "h1",
    {
        className: "first",
        id: "first",
        style: {
            fontSize: "60px",
            color: "orange",
            backgroundColor: "white"
        }
    },
    "Haseeb"
);
const element2 = React.createElement(
    "h1",
    {
        className: "first",
        id: "Second",
        style: {
            fontSize: "60px",
            color: "purple",
            backgroundColor: "white"
        }
    },
    "Khan"
);

const parent = document.getElementById("root");
// ReactDOM.render(element1,parent)
// ReactDOM.render(element2,parent)'


//  const ReactDOM =
//  {
//     render: function(reactElement,root)
//     {
//         root.innerHTML='';  //Done to remove all sorts of previous HTML so as to display a single render
//         const element=document.createElement(reactElement.type);
//         const {props}=reactElement

//         for(const key in props)
//         {
//             if( key == 'style')
//             {
//                 Object.assign(element.style,props.style)
//             }
//             else if (key == 'children')
//             {
//                 element.textContent=props[key];
//             }
//             else
//             {
//                 element[key]=props[key];
//             }
//         }
//         root.append(element);
//     }
//  }

//  ReactDOM.render(element1,root)             /*This method will render any one of two render calls.*/
//  ReactDOM.render(element2,root)


//TO RENDER BOTH WRAP THEM IN ONE PARENT

const paren1=React.createElement("div",null,element1,element2); //(type,props,children(element 1 and element 2))

//New Approach
//First Create Main container for Rendering
const root= ReactDOM.createRoot(document.getElementById("root"))
root.render(paren1)