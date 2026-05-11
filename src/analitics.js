function createAnalytics(){
    let counter = 0  
    let isDestroyed = false

    const listener = () => counter++

    document.addEventListener('click', listener)

    return {
        destroy() {
            document.removeEventListener('click', listener)
            isDestroyed = true;
        },

        getClicks() {
            if (isDestroyed){
                isDestroyed = false;
                // $('pre').html('HTML')
                return 'Analytics is destroyed   !!_____!!!!'
            }
            return counter
        }
    }

  }

  window.analytics = createAnalytics();
 