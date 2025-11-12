function init(){
//add your javascrip between these two lines of code
  const box = document.getElementById('entrybutton')
  const input = document.getElementById('entryinput')
  
  function handleClick() {
    //display message
    alert('Toney Boyne: ' + input.value);

    //change text output to whatever the user inputted
    document.getElementById('textoutput').textContent = input.value;
  }
  
  box.addEventListener('click', handleClick);
}






window.addEventListener('load', init);

