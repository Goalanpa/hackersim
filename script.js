const codeText = `
// System Bootstrap Initiated...
// Connecting to mainframe...
// Bypassing security protocols...

#include <linux/module.h>
#include <linux/kernel.h>
#include <linux/init.h>
#include <net/sock.h>
#include <linux/socket.h>
#include <linux/net.h>
#include <asm/types.h>
#include <linux/netconfig.h>
#include <linux/skbuff.h>

void kmem_cache_init(void)
{
    size_t left_over;
    struct cache_sizes *sizes;
    struct kmem_cache *cachep;

    init_MUTEX(&cache_chain_sem);
    INIT_LIST_HEAD(&cache_chain);

    cachep = &cache_cache;
    cachep->objsize = ALIGN(sizeof(struct kmem_cache), cache_line_size());
    cachep->flags = SLAB_NO_REAP;
    cachep->spinlock = SPIN_LOCK_UNLOCKED;
    cachep->name = "kmem_cache";
    cachep->gfporder = 0;
    
    for_each_online_node(node) {
        cachep->nodelists[node] = &initkmem_list3[node];
    }
    list_add(&cachep->next, &cache_chain);

    sizes = malloc_sizes;
    while (sizes->cs_size) {
        sizes->cs_cachep = kmem_cache_create(sizes->cs_name,
                sizes->cs_size, 0, SLAB_HWCACHE_ALIGN, NULL, NULL);
        sizes++;
    }
}

int stealth_connection(struct sockaddr_in *target) {
    struct socket *sock;
    int error;

    print_hex_dump(KERN_INFO, "Target IP: ", DUMP_PREFIX_ADDRESS, 16, 1, target, sizeof(*target), true);

    error = sock_create(AF_INET, SOCK_STREAM, IPPROTO_TCP, &sock);
    if (error < 0) {
        printk(KERN_ERR "Socket creation failed\\n");
        return error;
    }

    error = sock->ops->connect(sock, (struct sockaddr *)target, sizeof(*target), 0);
    if (error < 0) {
        printk(KERN_ERR "Connection to target failed\\n");
        sock_release(sock);
        return error;
    }

    return 0;
}

void extract_encrypted_payload(void *buffer, size_t length) {
    char key[] = "0x88f9a3e2b2c99f1a";
    for (size_t i = 0; i < length; i++) {
        ((char *)buffer)[i] ^= key[i % sizeof(key)];
    }
}

// Scanning for vulnerabilities...
// Vulnerability found: CVE-2024-XXXX
// Preparing exploit payload...
// Escalating privileges...
// Root access granted.
// Executing post-exploitation scripts...

void overwrite_log_files(void) {
    char *paths[] = {"/var/log/syslog", "/var/log/auth.log", "/var/log/messages"};
    for (int i = 0; i < 3; i++) {
        struct file *f = filp_open(paths[i], O_WRONLY | O_TRUNC, 0);
        if (!IS_ERR(f)) {
            vfs_write(f, "\\0", 1, &f->f_pos);
            filp_close(f, NULL);
        }
    }
}
`;

const terminal = document.getElementById('terminal');
const accessGranted = document.getElementById('access-granted');
const accessDenied = document.getElementById('access-denied');

let currentIndex = 0;
let messageTimeout;

document.addEventListener('keydown', (e) => {
    // Exclude functional keys like F1-F12 to allow normal browser functions like reload/dev tools
    const isFunctionKey = e.key.startsWith('F') && !isNaN(e.key.substring(1));
    const isCopyPaste = (e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v' || e.key === 'C' || e.key === 'V');
    
    if (!isFunctionKey && !isCopyPaste) {
        e.preventDefault();
    } else {
        return; // Let normal DevTools/Reload trigger without typing
    }
    
    // Pressing Enter -> Access Granted
    if (e.key === 'Enter') {
        accessGranted.style.display = 'block';
        accessDenied.style.display = 'none';
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => {
            accessGranted.style.display = 'none';
        }, 3000);
        return;
    }
    
    // Pressing Escape -> Access Denied
    if (e.key === 'Escape') {
        accessDenied.style.display = 'block';
        accessGranted.style.display = 'none';
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => {
            accessDenied.style.display = 'none';
        }, 3000);
        return;
    }
    
    // Hide messages when typing normally
    if (accessGranted.style.display === 'block' || accessDenied.style.display === 'block') {
         accessGranted.style.display = 'none';
         accessDenied.style.display = 'none';
    }

    // Type chunk of characters
    const charsToAdd = Math.floor(Math.random() * 5) + 3; // 3 to 7 characters
    let chunk = "";
    
    for(let i = 0; i < charsToAdd; i++) {
        if (currentIndex >= codeText.length) {
            currentIndex = 0; // Loop the code
        }
        chunk += codeText[currentIndex];
        currentIndex++;
    }
    
    terminal.appendChild(document.createTextNode(chunk));
    
    // Auto scroll to bottom smoothly
    window.scrollTo(0, document.body.scrollHeight);
});

// Theme Selector functionality
function setTheme(theme) {
    document.body.className = 'theme-' + theme;
    
    // Update terminal prompt styling based on theme
    if (theme === 'powershell') {
         document.getElementById('terminal').innerHTML = 'PS C:\\Users\\Hacker&gt; ';
    } else if (theme === 'cmd') {
         document.getElementById('terminal').innerHTML = 'C:\\Users\\Hacker&gt; ';
    } else {
         document.getElementById('terminal').innerHTML = 'root@mainframe:~# ';
    }
    
    currentIndex = 0; // Reset typing progress
    
    // Remove focus from button so typing goes directly to document
    if(document.activeElement) {
        document.activeElement.blur();
    }
}

// Initialize default theme
setTheme('hacker');
