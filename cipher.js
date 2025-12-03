window.cipher = {
  encode: (offset, string) => {
    let result = "";
    offset = parseInt(offset);

    for (let i = 0; i < string.length; i++) {
      let char = string[i];
      let code = string.charCodeAt(i);

      if (code >= 65 && code <= 90) { // Mayúsculas
        result += String.fromCharCode(((code - 65 + offset + 26) % 26) + 65);
      } else if (code >= 97 && code <= 122) { // Minúsculas
        result += String.fromCharCode(((code - 97 + offset + 26) % 26) + 97);
      } else { // Otros caracteres
        result += char;
      }
    }

    return result;
  },

  decode: (offset, string) => {
    let result = "";
    offset = parseInt(offset);

    for (let i = 0; i < string.length; i++) {
      let char = string[i];
      let code = string.charCodeAt(i);

      if (code >= 65 && code <= 90) { // Mayúsculas
        result += String.fromCharCode(((code - 65 - offset + 26) % 26) + 65);
      } else if (code >= 97 && code <= 122) { // Minúsculas
        result += String.fromCharCode(((code - 97 - offset + 26) % 26) + 97);
      } else { // Otros caracteres
        result += char;
      }
    }

    return result;
  }
};


