import ToDoList from './ToDoList/ToDo';
import Orb from './ToDoList/Orb';

function App() {
  const todoAppContainerStyle = {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    color: 'white',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    padding: '20px',
    pointerEvents: 'none',
  };

  const orbContainerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: -1,
    backgroundColor: 'black',
  };

  return (
    <>
      <div style={orbContainerStyle}>
        <Orb hoverIntensity={0.5} rotateOnHover={true} hue={0} forceHoverState={false} />
      </div>
      <div style={todoAppContainerStyle}>
        <ToDoList />
      </div>
    </>
  );
}
export default App;
