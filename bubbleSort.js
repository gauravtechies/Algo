function BubbleSort(arr) {
    let checkIfSwaped = false;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= arr[i + 1]) {
            continue;
        }
        if (arr[i] > arr[i + 1]) {
            console.log(arr[i], arr[i + 1], 'start')
            let temp = arr[i];
            arr[i] = arr[i + 1];
            arr[i + 1] = temp;
            console.log(arr[i], arr[i + 1], 'end')
            checkIfSwaped = true
        }
    }
    if (checkIfSwaped) {
        return BubbleSort(arr)
    } else {
        return arr
    }
}

console.log(BubbleSort([-6, 20, 8, -2, 4]));