Client side routing in React
only changing part of the web-page
manipulating the url without redirecting - uses Push-states, .....
once we refresh the page, it acatually forces to change/ fetch all the content again.

also in content.js, we used add event listener on load - hence as a part of the web-page is loaded - it doesnt get totally refreshed.   

so once the bookmard icon is added in the page or the DOM, the button persists even after switching to some other similar page-
but if we go to some other page, and come back to the problem page, we wont see that.

Because the page is a Single page application (SPA)

Solution - in manifest.js - we will change the scope of it to all maang.in pages****    

or a good solution is to add an observer - it observes the changes happening to our document body - including child and subtree of the body