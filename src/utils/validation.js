function checkText(data) {
  let isError = false;

  if (!data) {
    isError = true;
  }

  return isError;
}

function checkErrors(obj) {
  let isError = false;

  for (const [, value] of Object.entries(obj)) {
    if (value) {
      isError = true;
      break;
    }
  }

  return isError;
}

export const validation = {
  checkText,
  checkErrors,
};