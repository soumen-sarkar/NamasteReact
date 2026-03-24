const root = ReactDOM.createRoot(document.getElementById("root"));
// const element = React.createElement("h1", {id: "heading1"}, "Hello World from React");
const element = React.createElement("div", {id: "parent"}, 
                React.createElement("div", {id: "child"}, 
                    [
                        React.createElement("h1", {id: "heading1"}, "I'm H1 tag"),
                        React.createElement("h2", {id: "heading2"}, "I'm H2 tag")
                    ]
                )
)
root.render(element);