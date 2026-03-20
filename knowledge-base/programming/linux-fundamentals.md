# Linux Fundamentals: Do Zero ao Administrador

## O que é Linux?

Sistema operacional tipo Unix, kernel open-source criado por Linus Torvalds em 1991. Usado em servidores (90%+市场份额), smartphones Android, supercomputadores, IoT.

---

## Distribuições (Distros)

### Famílias Principais
- **Debian/Ubuntu:** estável, user-friendly, grande repositório
  - Ubuntu (desktop/server)
  - Debian (ultra-stável)
- **RHEL/CentOS/Fedora:** enterprise, estável
  - RHEL (Red Hat Enterprise Linux) — pago, suporte
  - CentOS Stream (community RHEL)
  - Rocky Linux, AlmaLinux (alternativas ao CentOS)
  - Fedora (cutting-edge, comunidade)
- **Arch Linux:** rolling release, DIY
  - Manjaro (mais amigável)
- **SUSE:** enterprise (SUSE Linux Enterprise) e community (openSUSE)

Para iniciantes: **Ubuntu LTS** (Long Term Support, 5 anos suporte)

---

## Shell & Command Line

### Prompt
`[user@hostname ~]$` 
- user: logado
- hostname: nome da máquina
- ~: diretório atual (~ = home)
- $: usuário normal, #: root

### Comandos Básicos

**Navegação**
- `pwd` — print working directory (onde estou)
- `ls` — list files (`-l` detalhado, `-a` mostra ocultos)
- `cd` — change directory (`cd ~` home, `cd ..` sobe)

**Manipulação de arquivos**
- `cat file` — mostrar conteúdo
- `less file` — paginar (q para sair)
- `head -n 10 file` — primeiras 10 linhas
- `tail -f file` — last lines, follow (logs)
- `cp src dest` — copy
- `mv src dest` — move/rename
- `rm file` — remove (cuidado! não há lixeira)
- `mkdir dir` — create directory
- `rmdir dir` — remove empty dir
- `rm -r dir` — remove recursively (cuidado)

**Search**
- `find /path -name "*.txt"`
- `grep "pattern" file` — search inside files
- `grep -r "pattern" dir` — recursive

**Processos**
- `ps aux` — list all processes
- `top` / `htop` — interactive process viewer
- `kill PID` — terminate process
- `kill -9 PID` — force kill

**Sistema**
- `whoami` — quem está logado
- `hostname` — nome da máquina
- `uname -a` — kernel info
- `df -h` — disk usage human-readable
- `free -h` — memory usage
- `uptime` —系统运行时间, load average

**Rede**
- `ip addr` / `ifconfig` — network interfaces
- `ping host` — test connectivity
- `netstat -tulpn` — listening ports
- `ss -tulpn` — moderna alternative
- `curl URL` / `wget` — download

**Permissions**
- `chmod 755 file` — change mode (rwx)
- `chown user:group file` — change owner

**Help**
- `command --help`
- `man command` — manual pages
- `whatis command`

---

## Filesystem Hierarchy Standard (FHS)

```
/ — root filesystem
├── /bin — essential user binaries (ls, cp, etc)
├── /sbin — system binaries (admin)
├── /etc — configuration files
├── /home — user home directories
├── /root — home for root user
├── /tmp — temporary files (cleared on reboot)
├── /usr — user programs (/usr/bin, /usr/lib)
├── /var — variable data (logs, caches)
├── /dev — device files
├── /proc — process information (virtual)
├── /sys — system information (virtual)
├── /boot — boot loader files
├── /lib — shared libraries
├── /mnt — mount points temporary
├── /media — removable media (USB, CD)
└── /opt — optional software packages
```

---

## Permissions & Ownership

### 3 Classes
- Owner (u)
- Group (g)
- Others (o)

### 3 Permissions
- Read (r) — 4
- Write (w) — 2
- Execute (x) — 1

**chmod example:**
- `chmod 755 file` = rwx for owner, rx for group, rx for others
- `chmod +x file` = add executable to all
- `chmod u=rw,g=r,o=r file`

### Special permissions
- SUID (setuid) — run as owner (ex: /usr/bin/passwd)
- SGID (setgid) — run as group
- Sticky bit — only owner can delete

---

## Package Management

### Debian/Ubuntu
```bash
apt update           # refresh package lists
apt upgrade          # upgrade all packages
apt install package
apt remove package
apt autoremove      # remove deps not needed
dpkg -i package.deb  # install local .deb
```

### RHEL/CentOS
```bash
yum install package
yum remove package
yum update
# ou dnf (newer)
```

### Arch
```bash
pacman -S package
pacman -R package
pacman -Syu         # full system upgrade
```

---

## User & Group Management

```bash
useradd username
usermod -aG groupname username  # add to group
passwd username                 # set password
groupadd groupname
deluser username
id username                    # show uid/gid/groups
```

---

## Services & Systemd

Most modern distros use systemd.

```bash
systemctl start nginx
systemctl stop nginx
systemctl restart nginx
systemctl status nginx
systemctl enable nginx   # start on boot
systemctl disable nginx
journalctl -u nginx      # logs for service
```

---

## SSH (Secure Shell)

Acesso remoto seguro.

```bash
ssh user@hostname        # connect
ssh -i ~/.ssh/id_rsa user@host  # use specific key
scp file user@host:/path # copy via SSH
rsync -avz dir/ user@host:/path  # sync
```

**Key-based auth (sem senha):**
```bash
ssh-keygen -t ed25519   # generate key pair
ssh-copy-id user@host   # copy public key to server
```

---

## Cron & Automatização

```bash
crontab -e               # edit user crontab
# minute hour day month weekday command
0 2 * * * /backup.sh     # daily at 2am
```

---

## Troubleshooting Básico

1. Service não sobe? `journalctl -u service -b` (logs do boot atual)
2. Disco cheio? `df -h`
3. Memória insuficiente? `free -h`
4. Processo travado? `top` → identify PID → `kill`
5. Rede não funciona? `ip addr`, `ping`, `nslookup`
6. Permissão negada? `ls -l` check ownership/permissions

---

## Boas Práticas

- Use `sudo` apenas quando necessário (não logue como root)
- Mantenha sistema atualizado (`apt update && apt upgrade`)
- Faça backups regulares
- Configure firewall (`ufw` no Ubuntu, `firewalld` no RHEL)
- Monitore logs (`/var/log/syslog`, `/var/log/auth.log`)
- Documente mudanças
- Use version control para config files (git)

---

## Where to Learn More

- `man command` pages
- `--help` flag
- Online: Linux Journey, OverTheWire (wargames), Hack The Box
- Books: "The Linux Command Line" (William Shotts), "How Linux Works" (Brian Ward)

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
