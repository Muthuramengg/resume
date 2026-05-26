var addTwoNumbers = function(l1, l2) {
    l1 = convertArrtoLinkedList(l1);
    l2 = convertArrtoLinkedList(l2);
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;
   while(l1 !== null || l2 !== null || carry !== 0){
    let sum = carry;
    if(l1 !== null){
        sum += l1.value;
        l1 = l1.next;
    }
    if(l2 !== null){
        sum += l2.value;
        l2 = l2.next;
    }
        carry = Math.floor(sum/10);
        current.next = new ListNode(sum%10);
        current = current.next;
   }
   return dummy.next;
};
function ListNode(val,next=null){
    this.value = val;
    this.next = next;
}
function convertArrtoLinkedList(arr){
    const convertedArr = JSON.parse(arr);
    let linklist = new ListNode(0);
    let current = linklist;
    for(let e of convertedArr){
        current.next = new ListNode(e);
        current = current.next;
    }
    return linklist.next;
}
const list1 = process.argv[2];
const list2 = process.argv[3];
const value = addTwoNumbers(list1,list2);
console.log('value',value);