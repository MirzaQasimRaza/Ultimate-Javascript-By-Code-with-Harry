// To find whether cookie is enabled or not

console.log(navigator.cookieEnabled); // if true it means cookie enable, if false means cookie not enabled

// stores data in key = value pairs

// Setting cookies properly
// document.cookie = "firstName=SpongeBob; expires=Sun, 07 Sep 2025 12:00:00 UTC; path=/";
// document.cookie = "lastName=SquarePants; expires=Sun, 07 Sep 2025 12:00:00 UTC; path=/";

// Check stored cookies
console.log(document.cookie);

// document.cookie = "firstName=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
// document.cookie = "lastName=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

// console.log(document.cookie)
