const addBtn=document.querySelector('.add-btn');
const formContainer=document.querySelector('.input-container');
const monthDisplay=document.querySelector('.month');

window.onload = () => {
  const date = new Date();
  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date);

  const emoji={
    January: "🎉",
    February: "💖",
    March: "🌸" ,
    April: "🌼",
    May: "🌷",
    June: "☀️",
    July: "🏖️",
    August: "🌻",
    September: "🍂",
    October: "🎃",
    November: "🦃",
    December: "🎄"
  };

  monthDisplay.textContent = `It is ${monthName} ${emoji[monthName]}`;
};



addBtn.addEventListener('click', () => {
  formContainer.style.display = formContainer.style.display === 'grid' ? 'none' : 'grid';
  formContainer.classList.toggle('active');
});


const submitBtn=document.querySelector('.submit-btn');
const cancelBtn=document.querySelector('.cancel-btn');

const amountInput=document.querySelector('.input-amount');
const dateInput=document.querySelector('.input-date');
const descInput=document.querySelector('.input-desc');
const categoryInput=document.querySelector('.input-category');

const foodAmount=document.querySelector('.food-amount');
const carAmount=document.querySelector('.transport-amount');
const entertainmentAmount=document.querySelector('.entertainment-amount');
const shoppingAmount=document.querySelector('.shopping-amount');
const billsAmount=document.querySelector('.bills-amount');

// initial values
let categoryList={
  food: 0,
  car: 0 ,
  entertainment: 0,
  grocery: 0,
  bills: 0 
};

let totalExpense=0;

submitBtn.addEventListener('click', (e) => {
  e.preventDefault();
  console.log("submitted");
  
 
  if (amountInput.value === '' || dateInput.value === '' || descInput.value === '' || categoryInput.value === '') {
    alert('Please fill in all fields');
    return;
  }

  //add to total expense
  totalExpense += parseFloat(amountInput.value);
  document.querySelector('.total-amount').textContent = `RM ${totalExpense}`;

  //add to category
  if (categoryInput.value in categoryList) {
    categoryList[categoryInput.value] += parseFloat(amountInput.value);
    //display
    const category = categoryInput.value.toLowerCase();
   document.querySelector(`.${category}-amount`).textContent = `RM ${categoryList[categoryInput.value]}`;
  }

  displayExpenses();

  //reset form
  amountInput.value = '';
  dateInput.value = '';
  descInput.value = '';
  categoryInput.value = '';

  formContainer.style.display = 'none';

});

cancelBtn.addEventListener('click', (e) => {
  e.preventDefault();
  console.log("cancelled");

  //reset form
  amountInput.value = '';
  dateInput.value = '';
  descInput.value = '';
  categoryInput.value = '';
  formContainer.style.display = 'none';
});

function displayExpenses() {
  const historyContainer = document.querySelector('.history');

  const existingDateSection = Array.from(document.querySelectorAll('.item-date'))
    .find(dateEl => dateEl.textContent === dateInput.value);
    // converts the NodeList into a true array so that .find() works properly
    //find() returns the first element that satisfies the condition

  if (!existingDateSection) {
    // Create new date section
    const newDateSection = document.createElement('div');
    newDateSection.classList.add('history-list-of-the-day');

    newDateSection.innerHTML = `
      <p class="item-date">${dateInput.value}</p>
      <div class="history-item">
        <p class="item-category"></p>
        <div class="item-details">
          <p class="item-desc"></p>
          <p class="item-amount"></p>
        </div>
      </div>
    `;

    const category = newDateSection.querySelector('.item-category');
    const desc = newDateSection.querySelector('.item-desc');
    const amount = newDateSection.querySelector('.item-amount');

    // set icon based on category
    setCategoryIcon(category);
    desc.textContent = descInput.value;
    amount.textContent = `- RM ${amountInput.value}`;

    historyContainer.appendChild(newDateSection);
  } else {
    // Append to existing section
    const dateSection = existingDateSection.parentElement;
    const historyItem = document.createElement('div');
    historyItem.classList.add('history-item');

    historyItem.innerHTML = `
      <p class="item-category"></p>
      <div class="item-details">
        <p class="item-desc"></p>
        <p class="item-amount"></p>
      </div>
    `;

    const category = historyItem.querySelector('.item-category');
    const desc = historyItem.querySelector('.item-desc');
    const amount = historyItem.querySelector('.item-amount');

    setCategoryIcon(category);
    desc.textContent = descInput.value;
    amount.textContent = `- RM ${amountInput.value}`;

    dateSection.appendChild(historyItem);
  }

  // helper function
  function setCategoryIcon(categoryEl) {
    const iconMap = {
      food: "fork_spoon",
      car: "directions_car",
      entertainment: "sports_esports",
      grocery: "local_grocery_store",
      bills: "receipt_long"
    };
    const icon = iconMap[categoryInput.value] ;
    categoryEl.innerHTML = `<span class="material-symbols-outlined">${icon}</span>`;
  }

  sortHistoryByDate();
}

function sortHistoryByDate() {
  const historyContainer = document.querySelector('.history');
  const dateSections = Array.from(document.querySelectorAll('.history-list-of-the-day'));
  
  // Sort sections
  dateSections.sort((a, b) => {
    const dateA = a.querySelector('.item-date').textContent; // "2025-10-08"
    const dateB = b.querySelector('.item-date').textContent; // "2025-10-09"
    
    // return dateB.localeCompare(dateA); // newest first
     return dateA.localeCompare(dateB); // oldest first
  });
  
  // Clear and add back in order
  historyContainer.innerHTML = '';
  dateSections.forEach(section => historyContainer.appendChild(section));
}
