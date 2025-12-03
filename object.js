let list = [10, 2, 11, 23, 2, 3, 5, 6, 4, 2, 3, 2, 2, 2];
displayStatistic(list);

function getObjekt(arr) {
  let stats = {};
  for (let num of arr) {
    if (stats[num] === undefined) {
      stats[num] = 1;
    } else {
      stats[num]++;
    }
  }
  return stats;
}

function getMinElement(arr) {
  let min;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i][1] === 1) {
      min = arr[i][0];
      break;
    }
  }
  return min;
}

async function getMaxElement(arr, callBack) {
  await new Promise(res => {
    setTimeout(() => res(), 5000);
  });

  let count = 0;
  let max;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i][1] > count) {
      count = arr[i][1];
      max = arr[i][0];
    }
  }

  callBack(22);
  return max;
}



const maxEl = getMaxElement([1, 2, 22, 33], (max) => {
  console.log('ready', max);
});

function displayStatistic(mas) {
  let object = getObjekt(mas);
  let arr = Object.entries(object);
  let min = getMinElement(arr);
  let max = 0;

  let div = document.createElement("div");
  div.innerHTML = "Початковий масив: " + arr;
  document.body.append(div);

  let div1 = document.createElement("div");
  div1.innerHTML =
    "Число яке зустрічається найрідше: " + min; 
  document.body.append(div1);

  let div2 = document.createElement("div");
  div2.innerHTML =
    "Число яке зустрічається начастіше: " + max;
  document.body.append(div2);
}
