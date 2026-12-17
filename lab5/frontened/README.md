# React + vite
cd lab5
cd frontened
npm create vite@latest
app.jsx delete prev content
app.jsx (made function  and emported it)
# React component
js function that must return html contents
file must be saved with .jsx
file nsme must start with capital letter eg. app,book,user,product,productlist
component must be render as html tags
eg <app/> <book/> ,<user/> <product/> <productlist/>
must be closed during rendering
# useState
it is a function of react package that will manage page state state means update on page(html) of anything like button click,validation error , variable value change etc. 
it returns two things:
1. a variable
2. a function
`const [islogin, setLogin] = useState(false);`
`const [count,setCount] = useState(0);`
# useEffect
it ia function in react package that will automatically execute some cource after page loads it also contains a dependency array that will tell how many times useeffect will execute , if it is blank then it execute only once