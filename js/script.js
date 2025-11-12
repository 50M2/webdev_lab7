function init(){
//add your javascrip between these two lines of code
  const box = document.getElementById('entrybutton')
  const input = document.getElementById('entryinput')
  
  function handleClick() {
    alert('Toney Boyne: ' + input.value);
  }

  box.addEventListener('click', handleClick);
}






window.addEventListener('load', init);

