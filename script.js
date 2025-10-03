// Step 1: Create a Family Member Class
class FamilyMember {
  constructor(name, age, gender) {
    this.name = name;
    this._age = age;
    this.gender = gender;
  }
  // Step 2: Add Getter and Setter for Age
  get age() {
    return this._age;
  }
  set age(value) {
    if (value > 0 && value < 100) {
      this._age = value;
    } else {
      console.error('Invalid age');
    }
  }
  // Step 3: Add methods for features
  addAge() {
    this._age += 1;
  }
  changeName(newName) {
    this.name = newName;
  }

  introduce() {
    return `Hi, I'm ${this.name}, ${this._age} years old.`;
  }
  // Step 4: Add a Static Method
  static memberCount(list) {
    return list.length;
  }
}

// Step 5: Add Inheritance with ChildMember
class ChildMember extends FamilyMember {
  constructor(name, age, gender, school) {
    super(name, age, gender);
    this.school = school;
  }

  addAge() {
    super.addAge();
    console.log(`${this.name} is growing up! Age is now ${this.age}`);
  }
}

// Step 6: Handle Form Submission and Add Members to Array
const familyMembers = [];

function submitFamilyMember() {
  const nameInput = document.getElementById('name');
  const ageInput = document.getElementById('age');
  const genderInput = document.getElementById('gender');

  const name = nameInput.value.trim();
  const age = parseInt(ageInput.value);
  const gender = genderInput.value.trim();

  if (!name || !age || !gender) {
    alert('Please fill all fields.');
    return;
  }

  let member;

  if (age < 18) {
    const school = prompt('Enter school name for child:');
    member = new ChildMember(name, age, gender, school);
  } else {
    member = new FamilyMember(name, age, gender);
  }

  familyMembers.push(member);

  // Optional: reset inputs
  nameInput.value = '';
  ageInput.value = '';
  genderInput.value = '';

  // Update table
  reloadFamilyMembers();
}

// Step 7: Display Members in a Table
function reloadFamilyMembers() {
  const tbody = document.getElementById('familyMembers').tBodies[0];
  tbody.innerHTML = '';
  familyMembers.forEach((member, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${member.name}</td>
      <td>${member.age}</td>
      <td>${member.gender}</td>
      <td>
        <button class="primary small" onclick="addAge(${index})">Add Age</button>
        <button class="primary small" onclick="changeName(${index})">Change Name</button>
      </td>
    `;
    tbody.appendChild(row);
  });
  const total = document.getElementById('totalMembers');
  total.textContent = `Total Family Members: ${FamilyMember.memberCount(
    familyMembers
  )}`;
}

// Step 8: Wrapper functions for Buttons
function addAge(index) {
  familyMembers[index].addAge();
  reloadFamilyMembers();
}

function changeName(index) {
  const newName = prompt('Enter new name:');
  if (newName) {
    familyMembers[index].changeName(newName);
    reloadFamilyMembers();
  }
}
