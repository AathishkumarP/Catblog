const blogDetails = [
    {
      title: "Keeping Your Cat Healthy",
      meta: "By Aathish | July 25, 2025",
      content: "To keep your cat healthy, provide a balanced diet, fresh water daily, regular vet checkups, and mental stimulation. Don't forget to brush their fur and clean their litter box regularly.Spot health problems early by checking for signs of injury or illness and don't forget, cats have a similar pain threshold to people.Keep an eye out for behaviour changes stressed or insecure cats can become unwell, and changes to their behaviour can be an early sign that something's wrong.Changes may not always be obvious, as cats can have different ways of showing that they're upset or in pain.Get it checked if you notice anything unusual, including changes in behaviour or grooming habits, take your cat to the vet as soon as possible. Only use medicine your vet has prescribed human and dog medicines can be very dangerous to cats.",
      image: "images/img1.jpeg"
    },
    {
      title: "Training Your Cat Like a Pro",
      meta: "By Hari | July 20, 2025",
      content: "As with anything new, it’s important to start with the basics first. As tempting as it may be to jump right into training your cat to jump through a hoop, chances are that would end in frustration for both of you. When your cat is first beginning, we recommend starting with 3-5 minute sessions once or twice a day. Short but frequent and consistent training sessions will be way more effective than longer ones. For example, having two to three 5 minute training sessions in a day.The clicker takes a snap shot of the correct behavior and let’s your cat know which behavior earned the reward. For clicker training to work properly, it’s essential to click right at the precise moment your cat performs the desired behavior. Because the click is a promise of a reward, it’s necessary always to give your cat a treat after you click. Behavior that gets rewarded gets repeated, so once your cat knows what behavior is earning treats, they will start to offer that behavior making it easy for you to add a signal down the road.",
      image: "images/img2.jpg"
    },
    {
      title: "10 Fun Facts About Cats",
      meta: "By Madan | July 10, 2025",
      content: "1. Cats can jump up to 6 times their height.\n2. They have a total of 18 toes.\n3. There are over 500 million pet cats! \n4. Cats sleep for around 13 to 16 hours a day (70% of their life).\n5. 1 year of a cats life equals to 15 years of a humans live.\n6. One of the largest domestic cat breeds is a Maine Coon.\n7. The smallest cat breed is a Singapura.\n8. Purring means a cat is content.\n9. A cat can run up to 30mph.\n10. The oldest cat was 38 years old.",
      image: "images/img3.jpg"
    }
  ];
  
 function showModal(index) {
  const modal = document.getElementById("modal");
  const { title, meta, content, image } = blogDetails[index];
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-meta").textContent = meta;
  document.getElementById("modal-content").innerHTML = content.replace(/\n/g, "<br>");
  document.getElementById("modal-image").src = image;
  modal.style.display = "flex";
}

  
  function closeModal() {
    document.getElementById("modal").style.display = "none";
  }
  