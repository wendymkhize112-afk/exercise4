// TODO: Create a function that validates user input
const age = prompt("Please enter your age:");

// TODO: Create a function that demonstrates multiple error types
function Errors() {
  const errorTriggers = [
  
    () => {
      console.log(undeclaredVariable);
    },

    
    () => {
      const num = 42;
      num.toUpperCase();
    },

    
    () => {
      const arr = new Array(-1); // Invalid array length
    },

    
    () => {
      JSON.parse("{ bad json }");
    },

    
    () => {
      decodeURIComponent("%");
    },

    
    () => {
      throw new Error("Something went wrong in custom logic.");
    }
  ];

  errorTriggers.forEach((trigger, index) => {
    try {
      trigger();
    } catch (err) {
      console.log(`Test ${index + 1} -> [${err.name}]: ${err.message}`);
    }
  });
}

Errors();

  
// TODO: Create a collection of helper functions for string manipulation 
const StringUtils = {
 }
  capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  
  toTitleCase(str) {
    if (!str) return "";
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };


  
  slugify(str) {
    return str
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") 
      .replace(/[\s_-]+/g, "-") 
      .replace(/^-+|-+$/g, ""); 
  };

  
// TODO: Create helper functions for array operations 
const ArrayUtils = {
}
  unique(arr, keyFn = null) {
    if (!keyFn) return [...new Set(arr)];
    const seen = new Set();
    return arr.filter((item) => {
      const key = keyFn(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  
  chunk(arr, size = 2) {
    if (size <= 0) return [];
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  
  groupBy(arr, keyOrFn) {
    const getKey = typeof keyOrFn === "function" ? keyOrFn : (item) => item[keyOrFn];
    return arr.reduce((acc, item) => {
      const key = getKey(item);
      (acc[key] ??= []).push(item);
      return acc;
    }, {});
  };

  
  shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };


console.log(ArrayUtils.unique([1, 2, 2, 3]));            
console.log(ArrayUtils.unique(users, (u) => u.id));        
console.log(ArrayUtils.chunk([1, 2, 3, 4, 5], 2));     
console.log(ArrayUtils.groupBy(users, "role"));        
console.log(ArrayUtils.shuffle([1, 2, 3, 4]));           
