const allQuestions = [

  // ================= Lesson 16: Creative Collaboration =================

  {
    question: "What is the main purpose of collaborative drawing software?",
    options: [
      "To play games alone",
      "To work together with others",
      "To delete files from a computer",
      "To print documents only"
    ],
    correct: "To work together with others"
  },
  {
    question: "Why is it helpful to have a chat feature while collaborating on a drawing?",
    options: [
      "To ignore your teammates",
      "To discuss work and share ideas",
      "To play music for the group",
      "It is not helpful at all"
    ],
    correct: "To discuss work and share ideas"
  },


  // ================= Lesson 17: Using Collaboration Software for Research =================

  {
    question: "What is the definition of a \"Poll\"?",
    options: [
      "A tall rod used for support",
      "A way to collect opinions",
      "A file that breaks computers",
      "A tool for creating shapes"
    ],
    correct: "A way to collect opinions"
  },
  {
    question: "Why is it important for poll results to be displayed clearly in charts or bars?",
    options: [
      "To make the screen look colorful",
      "To show data clearly",
      "To hide the real answers",
      "Because the teacher likes bars"
    ],
    correct: "To show data clearly"
  },


  // ================= Lesson 18: An Introduction to Data Capture =================

  {
    question: "Which of the following is a correct definition of \"Data\"?",
    options: [
      "A drawing made in Paint",
      "Facts gathered for analysis",
      "A computer keyboard",
      "A story book"
    ],
    correct: "Facts gathered for analysis"
  },
  {
    question: "What is the first step in “Data Capture”?",
    options: [
      "Deleting the old file",
      "Collecting the raw facts",
      "Printing a large poster",
      "Selling the computer parts"
    ],
    correct: "Collecting the raw facts"
  },


  // ================= Lesson 19: Different Data Sources =================

  {
    question: "What does \"QR\" stand for?",
    options: [
      "Quiet Reading",
      "Quick Response",
      "Quality Record",
      "Question Roll"
    ],
    correct: "Quick Response"
  },


  // ================= Lesson 20: Using Data to Make Decisions =================

  {
    question: "What is a \"Filter\" used for on a website?",
    options: [
      "To make the internet faster",
      "To narrow a search",
      "To delete my personal information",
      "To take a screenshot"
    ],
    correct: "To narrow a search"
  },
  {
    question: "You are searching for a holiday and too many results appear. What should you use to see only the cheap ones?",
    options: [
      "A parameter",
      "A filter for price range",
      "A barcode reader",
      "A collaborative drawing tool"
    ],
    correct: "A filter for price range"
  },


  // ================= Lesson 21: Creating a Database =================

  {
    question: "In a database, data is arranged into rows and columns. What is each small box in this arrangement called?",
    options: [
      "A cell",
      "A folder",
      "A file",
      "A frame"
    ],
    correct: "A cell",
    image: "./images/L21-2.png"
  },
  {
    question: "Look at this database table and answer the question. A shopkeeper wants to reorder items with stock of 5 or less. Which items need reordering?",
    options: [
      "Apples and Grapes",
      "Bananas only",
      "Bananas and Oranges",
      "Oranges only"
    ],
    correct: "Bananas and Oranges",
    image: "./images/L21-7.png"
  },


  // ================= Lesson 22: Organising Data Using a Database 1 =================

  {
    question: "What does \"sorting\" mean in a database?",
    options: [
      "Deleting old records",
      "Arranging records in order",
      "Linking two tables",
      "Exporting to spreadsheet"
    ],
    correct: "Arranging records in order"
  },
  {
    question: "A student sorts the table by Price ascending. A new item is added with Price £0.71 and Stock 10. When sorted by Price ascending then Stock ascending, where does the new item appear relative to Sugar (£0.71, Stock 17)?",
    options: [
      "After Sugar, because its stock is lower",
      "Before Sugar, because its stock is lower",
      "After Sugar, because its price is the same",
      "Before Rock Salt, because its price is lowest"
    ],
    correct: "Before Sugar, because its stock is lower",
    image: "./images/L22-9.png"
  },


  // ================= Lesson 23: Organising Data Using a Database 2 =================

  {
    question: "Which symbol is used as a wildcard in a database query?",
    options: [
      "@",
      "#",
      "*",
      "!"
    ],
    correct: "*"
  },
  {
    question: "A teacher runs a query for Score = 85 AND City = London AND Subject = Math. Which students appear?",
    options: [
      "Aiden only",
      "Aiden and Ethan",
      "Carlos and Ethan",
      "Aiden, Carlos, and Ethan"
    ],
    correct: "Aiden and Ethan",
    image: "./images/L23-7.png"
  },


  // ================= Lesson 24: Using Data to Create New Information =================

  {
    question: "What is \"Information\"?",
    options: [
      "Data that has been contextualized and structured to provide meaning",
      "Quantitative and qualitative facts systematically stored within a database",
      "Meaningful objective facts derived exclusively from direct observation",
      "Raw, unstructured facts and observations compiled for processing"
    ],
    correct: "Data that has been contextualized and structured to provide meaning"
  },
  {
    question: "Look at these three records and determine which item has the highest total stock value.",
    options: [
      "Paprika with £9.94",
      "Cinnamon with £73.47",
      "All three have the same value",
      "Oatmeal with £20.79"
    ],
    correct: "Cinnamon with £73.47",
    image: "./images/L24-10.png"
  },


  // ================= Lesson 25: Exporting to a Spreadsheet =================

  {
    question: "What does \"Exporting Data\" mean?",
    options: [
      "Deleting records from a database",
      "Sorting records in alphabetical order",
      "Transferring data from one software to another",
      "Printing data onto paper sheets"
    ],
    correct: "Transferring data from one software to another"
  },


  // ================= Lesson 26: Spreadsheets: Working Faster with Numbers =================

  {
    question: "Which symbol must start every formula in a spreadsheet?",
    options: [
      "&",
      "#",
      "@",
      "="
    ],
    correct: "="
  },


  // ================= Lesson 27: Data Modelling: Managing Money =================

  {
    question: "What is the main definition of data modelling within a spreadsheet?",
    options: [
      "Drawing a 3D model for your set of data.",
      "Organizing colorful file labels for folders.",
      "Using spreadsheets to plan future outcomes.",
      "Using spreadsheets to organize the data."
    ],
    correct: "Using spreadsheets to organize the data."
  },
  {
    question: "What is the correct formula to calculate leftover saving if B2 contains income, C2 comic cost, and D2 sweet cost?",
    options: [
      "=B2*C2/D2",
      "=B2-C2-D2",
      "=C2+B2+D2",
      "=B2-(C2-D2)"
    ],
    correct: "=B2-C2-D2",
    image: "./images/L27-5.png"
  },


  // ================= Lesson 28: Effective Data Presentation 1 =================

  {
    question: "What is the professional definition of “formatting” in a spreadsheet?",
    options: [
      "Entering a formula",
      "Changing how data looks",
      "Removing old data",
      "Saving the file"
    ],
    correct: "Changing how data looks"
  },


  // ================= Lesson 29: Effective Data Presentation 2 =================

  {
    question: "What is the main advantage of a pie chart over other types of charts?",
    options: [
      "Shows how total is divided into different parts",
      "Always uses fewer colours than other charts",
      "Only one value",
      "Shows change over time"
    ],
    correct: "Shows how total is divided into different parts"
  },
  {
    question: "A pie chart below shows the favourite fruits of students in a class. Two slices look almost the same size, making it difficult to compare them accurately. What would help you compare the two slices more accurately?",
    options: [
      "Make the pie chart smaller",
      "Add percentage labels to the slices",
      "Changing the chart's background colour",
      "Remove one of the slices"
    ],
    correct: "Add percentage labels to the slices",
    image: "./images/L29-7.png"
  },


  // ================= Lesson 30: Improving a Presentation =================

  {
    question: "The numbers in one column appear as #####. What does this MOST likely mean?",
    options: [
      "The data has been deleted.",
      "The data is incorrect.",
      "The data does not fit",
      "The data is missing"
    ],
    correct: "The data does not fit",
    image: "./images/L30-1.png"
  },

];