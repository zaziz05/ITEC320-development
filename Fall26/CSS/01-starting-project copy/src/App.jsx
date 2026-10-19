function App() {
  return (
    <div>
      <header>
        <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          Fundamental React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
      <main>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}
    function Header() {
      const description = reactDescription[getRandomInt(2)];
      return(
        <header>
          <img src={reacImg} alt="Styled atom"/>
          <h1> React Essentials</h1>
          <p>
            {description}React concepts you will need 
            going to build!
          </p>
        </header>

      )      
    }
    function UserData(){
      const user ={
        first:"George",
        last:"Salayka",
        age: 41,
      };
      
    }
  

export default App;
