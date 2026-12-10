 function TimeUpdate() {
                var Time = new Date().toLocaleString();
                var TimeText = document.querySelector("#TimeEle");
                TimeText.innerHTML = Time;
                }

                setInterval(TimeUpdate, 1000);