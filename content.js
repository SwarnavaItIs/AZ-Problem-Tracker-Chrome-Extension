const bookmarkImgURL = chrome.runtime.getURL("assets/bookmark.png");
const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY";

const observer = new MutationObserver(() => {
    addBookmarkButton();
});

observer.observe(document.body, { childList: true, subtree: true });

addBookmarkButton();

function onProblemsPage() {
    return window.location.pathname.startsWith('/problems/');
}

function addBookmarkButton() {
    console.log("Triggering");

    if (!onProblemsPage() || document.getElementById("add-bookmark-button")) return;

    const bookmarkButton = document.createElement("img");
    bookmarkButton.id = "add-bookmark-button";
    bookmarkButton.src = bookmarkImgURL;
    bookmarkButton.style.height = "30px";
    bookmarkButton.style.width = "30px";
    bookmarkButton.style.cursor = "pointer";
    bookmarkButton.style.marginTop = "8px";

    const questionTitle = document.getElementsByClassName(
        "flex flex-wrap items-start justify-between gap-3"
    )[0];

    if (!questionTitle) {
        console.log("Question title not found");
        return;
    }

    questionTitle.insertAdjacentElement("afterend", bookmarkButton);

    bookmarkButton.addEventListener("click", addNewBookmarkHandler);
}

async function addNewBookmarkHandler() {
    try {
        const currentBookmarks = await getCurrentBookmarks();

        const azProblemUrl = window.location.href;
        const uniqueId = extractUniqueId(azProblemUrl);

        const problemTitleElement = document.querySelector("h4.font-rubik.font-bold");

        if (!problemTitleElement) {
            console.log("Problem title not found");
            return;
        }

        const problemName = problemTitleElement.innerText.trim();

        if (currentBookmarks.some((bookmark) => bookmark.id === uniqueId)) return;

        const bookmarkObj = {
            id: uniqueId,
            name: problemName,
            url: azProblemUrl
        };

        const updatedBookmarks = [...currentBookmarks, bookmarkObj];

        chrome.storage.sync.set({ [AZ_PROBLEM_KEY]: updatedBookmarks }, () => {
            console.log("Updated the bookmarks correctly to ", updatedBookmarks);
        });
    } catch (error) {
        console.log("Error while adding bookmark:", error);
    }
}
function extractUniqueId(url) {
    const start = url.indexOf("problems/") + "problems/".length;
    const end = url.indexOf("?", start);
    return end === -1 ? url.substring(start) : url.substring(start, end);
}

function getCurrentBookmarks() {
    return new Promise((resolve, reject) => {
        chrome.storage.sync.set({ AZ_PROBLEM_KEY: updatedBookmarks }, () => {
                    resolve(results[AZ_PROBLEM_KEY] || []);
        });
    });
}