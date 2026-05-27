const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault ();
    const boy = document.getElementById('boy');
    const girl = document.getElementById('girl');
    
    const l1= boy.value.length;
     const l2= girl.value.length;

     const lovePercentage = Math.floor((l1 + l2) % 100);

     const result = document.getElementById('result');
     result.textContent = `Your Love Percentage: ${lovePercentage}%`;
     form.reset();
})