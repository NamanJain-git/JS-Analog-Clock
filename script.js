 const secondHand = document.querySelector('.sec-hand');
        const minHand = document.querySelector('.min-hand');
        const hourHand = document.querySelector('.hour-hand');
        const input= document.querySelector('.curr-time');

        function set_Date() {
            const now = new Date();

            const seconds = now.getSeconds();
            const secondtodegree = ((seconds / 60) * 360) + 90;

            // Fix jump when reaching 0 seconds
            if (seconds === 0) {
                secondHand.style.transition = 'none';
            } else {
                secondHand.style.transition = '';
            }

            secondHand.style.transform = `rotate(${secondtodegree}deg)`;

            const minutes = now.getMinutes();
            const minstodegree = ((minutes / 60) * 360) + 90;
            minHand.style.transform = `rotate(${minstodegree}deg)`;

            const hours = now.getHours();
            const hourstodegree = ((hours % 12) / 12 * 360) + ((minutes / 60) * 30) + 90;
            hourHand.style.transform = `rotate(${hourstodegree}deg)`;

            console.log(`${hours}:${minutes}:${seconds}`);
            input.value= (`${hours}:${minutes}:${seconds}`); //print value on input field
        }

        setInterval(set_Date, 1000);


        const clockFace = document.querySelector('.clock-face');

        for (let i = 1; i <= 12; i++) {
            const number = document.createElement('div');
            number.classList.add('number');
            number.textContent = i;

            const angle = (i * 30) - 90;
            const radius = 100;

            const x = radius * Math.cos(angle * Math.PI / 180);
            const y = radius * Math.sin(angle * Math.PI / 180);

            number.style.position = 'absolute';
            number.style.left = `calc(50% + ${x}px)`;
            number.style.top = `calc(50% + ${y}px)`;
            number.style.transform = 'translate(-50%, -50%)';
            number.style.fontSize = '1.5rem';
            number.style.fontWeight = 'bold';
            number.style.color = 'white';

            clockFace.appendChild(number);
        }