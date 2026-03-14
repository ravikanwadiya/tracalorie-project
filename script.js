class CalorieTracker {
  constructor() {
    // ===============================
    // VARIABLES
    // ===============================
    this.dailyLimit = 2000;
    this.consumedCalories = 0;
    this.burnedCalories = 0;

    // ===============================
    // ELEMENTS
    // ===============================
    this.setLimitBtn = document.getElementById("set-limit-btn");
    this.resetBtn = document.getElementById("reset-btn");

    this.dailyLimitDisplay = document.getElementById("daily-limit");
    this.gainLossDisplay = document.getElementById("gain-loss");

    this.consumedDisplay = document.getElementById("calories-consumed");
    this.burnedDisplay = document.getElementById("calories-burned");
    this.remainingDisplay = document.getElementById("calories-remaining");

    this.remainingBox = this.remainingDisplay.parentElement;

    this.addMealBtn = document.getElementById("add-meal-btn");
    this.mealForm = document.getElementById("meal-form");
    this.addMealItem = document.getElementById("add-meal-item");

    this.mealName = document.getElementById("meal-name");
    this.mealCalories = document.getElementById("meal-calories");
    this.mealList = document.getElementById("meal-list");

    this.addWorkoutBtn = document.getElementById("add-workout-btn");
    this.workoutForm = document.getElementById("workout-form");
    this.addWorkoutItem = document.getElementById("add-workout-item");

    this.workoutName = document.getElementById("workout-name");
    this.workoutCalories = document.getElementById("workout-calories");
    this.workoutList = document.getElementById("workout-list");

    this.filterMeals = document.getElementById("filter-meals");
    this.filterWorkouts = document.getElementById("filter-workouts");

    this.progressBar = document.getElementById("progress-bar");

    this.init();
  }

  // ===============================
  // INIT
  // ===============================

  init() {
    this.loadLimit();
    this.loadMeals();
    this.loadWorkouts();
    this.updateCalories();
    this.addEventListeners();
  }

  // ===============================
  // EVENT LISTENERS
  // ===============================

  addEventListeners() {
    this.setLimitBtn.addEventListener("click", () => this.setLimit());
    this.resetBtn.addEventListener("click", () => this.resetDay());

    this.addMealBtn.addEventListener("click", () => {
      this.mealForm.style.display =
        this.mealForm.style.display === "none" ? "block" : "none";
    });

    this.addWorkoutBtn.addEventListener("click", () => {
      this.workoutForm.style.display =
        this.workoutForm.style.display === "none" ? "block" : "none";
    });

    this.addMealItem.addEventListener("click", () => this.addMeal());
    this.addWorkoutItem.addEventListener("click", () => this.addWorkout());

    this.mealList.addEventListener("click", (e) => this.deleteMeal(e));
    this.workoutList.addEventListener("click", (e) => this.deleteWorkout(e));

    this.filterMeals.addEventListener("keyup", () => this.filterMealsList());
    this.filterWorkouts.addEventListener("keyup", () =>
      this.filterWorkoutsList(),
    );
  }

  // ===============================
  // STORAGE
  // ===============================

  saveMeals() {
    const meals = [];

    this.mealList.querySelectorAll(".item").forEach((item) => {
      const name = item.querySelector("p").textContent;
      const calories = item.querySelector(".calorie").textContent;

      meals.push({ name, calories });
    });

    localStorage.setItem("meals", JSON.stringify(meals));
  }

  saveWorkouts() {
    const workouts = [];

    this.workoutList.querySelectorAll(".item").forEach((item) => {
      const name = item.querySelector("p").textContent;
      const calories = item.querySelector(".calorie").textContent;

      workouts.push({ name, calories });
    });

    localStorage.setItem("workouts", JSON.stringify(workouts));
  }

  // ===============================
  // LOAD DATA
  // ===============================

  loadLimit() {
    const savedLimit = localStorage.getItem("dailyLimit");

    if (savedLimit) {
      this.dailyLimit = parseInt(savedLimit);
      this.dailyLimitDisplay.textContent = savedLimit;
    }
  }

  loadMeals() {
    const meals = JSON.parse(localStorage.getItem("meals")) || [];

    meals.forEach((meal) => {
      this.createMealItem(meal.name, meal.calories);
      this.consumedCalories += parseInt(meal.calories);
    });
  }

  loadWorkouts() {
    const workouts = JSON.parse(localStorage.getItem("workouts")) || [];

    workouts.forEach((workout) => {
      this.createWorkoutItem(workout.name, workout.calories);
      this.burnedCalories += parseInt(workout.calories);
    });
  }

  // ===============================
  // CREATE ITEMS
  // ===============================

  createMealItem(name, calories) {
    const div = document.createElement("div");

    div.classList.add("item");

    div.innerHTML = `
      <p>${name}</p>
      <div>
        <span class="calorie">${calories}</span>
        <button class="delete">x</button>
      </div>
    `;

    this.mealList.appendChild(div);
  }

  createWorkoutItem(name, calories) {
    const div = document.createElement("div");

    div.classList.add("item");

    div.innerHTML = `
      <p>${name}</p>
      <div>
        <span class="calorie workout">${calories}</span>
        <button class="delete">x</button>
      </div>
    `;

    this.workoutList.appendChild(div);
  }

  // ===============================
  // ADD MEAL
  // ===============================

  addMeal() {
    const name = this.mealName.value;
    const calories = parseInt(this.mealCalories.value);

    if (name === "" || isNaN(calories)) {
      alert("Enter meal and calories");
      return;
    }

    this.createMealItem(name, calories);

    this.consumedCalories += calories;

    this.mealName.value = "";
    this.mealCalories.value = "";

    this.saveMeals();
    this.updateCalories();
  }

  // ===============================
  // ADD WORKOUT
  // ===============================

  addWorkout() {
    const name = this.workoutName.value;
    const calories = parseInt(this.workoutCalories.value);

    if (name === "" || isNaN(calories)) {
      alert("Enter workout and calories");
      return;
    }

    this.createWorkoutItem(name, calories);

    this.burnedCalories += calories;

    this.workoutName.value = "";
    this.workoutCalories.value = "";

    this.saveWorkouts();
    this.updateCalories();
  }

  // ===============================
  // DELETE
  // ===============================

  deleteMeal(e) {
    if (e.target.classList.contains("delete")) {
      const calories = parseInt(
        e.target.parentElement.querySelector(".calorie").textContent,
      );

      this.consumedCalories -= calories;

      e.target.parentElement.parentElement.remove();

      this.saveMeals();
      this.updateCalories();
    }
  }

  deleteWorkout(e) {
    if (e.target.classList.contains("delete")) {
      const calories = parseInt(
        e.target.parentElement.querySelector(".calorie").textContent,
      );

      this.burnedCalories -= calories;

      e.target.parentElement.parentElement.remove();

      this.saveWorkouts();
      this.updateCalories();
    }
  }

  // ===============================
  // SET LIMIT
  // ===============================

  setLimit() {
    const newLimit = prompt("Enter Daily Calorie Limit");

    if (newLimit === null || newLimit === "" || newLimit <= 0) {
      alert("Enter valid calorie limit");
      return;
    }

    this.dailyLimit = parseInt(newLimit);

    this.dailyLimitDisplay.textContent = newLimit;

    localStorage.setItem("dailyLimit", newLimit);

    this.updateCalories();
  }

  // ===============================
  // RESET DAY
  // ===============================

  resetDay() {
    if (confirm("Reset today's data?")) {
      this.consumedCalories = 0;
      this.burnedCalories = 0;

      this.mealList.innerHTML = "";
      this.workoutList.innerHTML = "";

      localStorage.removeItem("meals");
      localStorage.removeItem("workouts");

      this.updateCalories();
    }
  }

  // ===============================
  // UPDATE DASHBOARD
  // ===============================

  updateCalories() {
    const usedCalories = this.consumedCalories - this.burnedCalories;

    const remaining = this.dailyLimit - usedCalories;

    this.consumedDisplay.textContent = this.consumedCalories;
    this.burnedDisplay.textContent = this.burnedCalories;
    this.remainingDisplay.textContent = remaining;

    let percent = (usedCalories / this.dailyLimit) * 100;

    if (percent < 0) percent = 0;

    this.progressBar.style.width = percent + "%";

    if (usedCalories > this.dailyLimit) {
      const extra = usedCalories - this.dailyLimit;

      this.gainLossDisplay.textContent = extra;

      this.remainingBox.classList.add("over-limit");

      this.progressBar.style.background = "#e74c3c";
    } else {
      this.gainLossDisplay.textContent = 0;

      this.remainingBox.classList.remove("over-limit");

      this.progressBar.style.background = "#5aa53c";
    }
  }

  // ===============================
  // FILTER
  // ===============================

  filterMealsList() {
    const text = this.filterMeals.value.toLowerCase();

    this.mealList.querySelectorAll(".item").forEach((meal) => {
      const name = meal.querySelector("p").textContent.toLowerCase();

      meal.style.display = name.includes(text) ? "flex" : "none";
    });
  }

  filterWorkoutsList() {
    const text = this.filterWorkouts.value.toLowerCase();

    this.workoutList.querySelectorAll(".item").forEach((workout) => {
      const name = workout.querySelector("p").textContent.toLowerCase();

      workout.style.display = name.includes(text) ? "flex" : "none";
    });
  }
}

// ===============================
// START APP
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  new CalorieTracker();
});
