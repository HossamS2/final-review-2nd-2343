/* Two subjects for Nada Safwat: Operating Systems (40) and Digital Engineering (40).
   Every item is taken from the material Hosam sent:
   Final exam (16/8/2026), Mid exam (11/11/2025), OS Final Night sheets 1-5,
   Sheet 1-3 (2026), Sheet 1-3, Revision (Gantt charts), CH2 summary, the process
   chapter, the CH1-CH2 essay questions, and the two study decks.
   "src" keeps each question traceable to its file. */

const OS_QUESTIONS = [
  {
    "id": 1,
    "topic": "Foundations",
    "diff": "easy",
    "src": "Sheet 1 · Q1.1",
    "q": "What is the best description of an operating system?",
    "opts": [
      {
        "t": "A program that compiles source code into machine code",
        "why": "That is a compiler's job. The OS only provides the environment in which the compiler runs."
      },
      {
        "t": "A resource allocator and control program that manages hardware and gives programs a place to run",
        "why": ""
      },
      {
        "t": "A permanent storage area for the user's files",
        "why": "Files live on the disk. The OS manages the file system; it is not the storage itself."
      },
      {
        "t": "A library of functions that applications call for maths and strings",
        "why": "That describes a language runtime or standard library, not the operating system."
      }
    ],
    "a": 1,
    "why": "An OS sits between the user and the hardware. It allocates CPU, memory and I/O fairly, and it controls execution so programs cannot damage each other or the machine."
  },
  {
    "id": 2,
    "topic": "Foundations",
    "diff": "easy",
    "src": "Sheet 1 · Q1.1 / Arabic plan · slide 2",
    "q": "Which set lists the three main purposes of an operating system?",
    "opts": [
      {
        "t": "Resource management, a user interface, and control and protection",
        "why": ""
      },
      {
        "t": "Compiling, linking and debugging programs",
        "why": "Those are jobs of system programs and tools, not the core purposes of the OS."
      },
      {
        "t": "Booting, formatting disks and installing drivers",
        "why": "These are single tasks the OS performs, not its three overall purposes."
      },
      {
        "t": "Running the CPU, cooling the hardware and supplying power",
        "why": "Cooling and power are hardware concerns. The OS does not create electricity."
      }
    ],
    "a": 0,
    "why": "Resource management (CPU, memory, I/O), a convenient user interface, and control plus protection so programs do not interfere with each other or with the system."
  },
  {
    "id": 3,
    "topic": "Foundations",
    "diff": "medium",
    "src": "Sheet 1 · Q1.3",
    "q": "What is the main difficulty when writing an OS for a real-time environment?",
    "opts": [
      {
        "t": "Managing very large hard disks",
        "why": "Disk size is a storage problem. Real-time systems are usually small and have tight timing instead."
      },
      {
        "t": "Meeting strict time constraints, where a late answer is a wrong answer",
        "why": ""
      },
      {
        "t": "Supporting hundreds of users at the same time",
        "why": "That is a multi-user server concern. A real-time controller may serve a single task."
      },
      {
        "t": "Making the screen refresh smoothly",
        "why": "Display smoothness is a graphics concern, not the defining difficulty of real-time work."
      }
    ],
    "a": 1,
    "why": "Every task has a deadline. If the result arrives after the deadline the system has failed, so the scheduler and the code must be predictable, not just fast on average."
  },
  {
    "id": 4,
    "topic": "Foundations",
    "diff": "medium",
    "src": "Sheet 1 · Q1.4",
    "q": "Should applications such as web browsers and mail programs be part of the operating system?",
    "opts": [
      {
        "t": "Both arguments hold: bundling them is more convenient, but they are not essential to core OS work and can be installed separately",
        "why": ""
      },
      {
        "t": "Yes — a browser is required to use a computer, so it belongs in the kernel",
        "why": "Needing an app to be useful does not make it part of the kernel; bundling it into the kernel would also make the OS harder to change."
      },
      {
        "t": "No — only device drivers may be shipped with the OS",
        "why": "Too strict: systems ship with editors, file managers and browsers. The question is whether they belong inside the OS itself."
      },
      {
        "t": "It makes no difference, because the OS never controls which programs run",
        "why": "The OS does control program execution, so what ships with it affects size, security and update speed."
      }
    ],
    "a": 0,
    "why": "Sheet 1 asks you to argue both sides. Bundled apps make the system easier to use; keeping them out keeps the OS small, safer and easier to update. Both positions are valid answers."
  },
  {
    "id": 5,
    "topic": "Foundations",
    "diff": "medium",
    "src": "Sheet 1 · Q1.7 / Arabic plan · slide 3",
    "q": "What is the difference between an interrupt and a trap?",
    "opts": [
      {
        "t": "An interrupt comes from hardware; a trap comes from software",
        "why": ""
      },
      {
        "t": "An interrupt comes from software; a trap comes from hardware",
        "why": "This is the reverse of the truth. A keyboard press raises an interrupt; a system call raises a trap."
      },
      {
        "t": "They are two names for exactly the same event",
        "why": "They both transfer control to the kernel, but their source is different, and that difference is what the exam asks about."
      },
      {
        "t": "A trap stops the machine permanently; an interrupt does not",
        "why": "A trap is a normal, recoverable transfer into the kernel, not a fatal stop."
      }
    ],
    "a": 0,
    "why": "An interrupt is a signal from a device (a key press, a finished disk read) telling the CPU to pay attention. A trap is generated by software, either to report an error such as division by zero or, deliberately, to ask for an OS service through a system call."
  },
  {
    "topic": "Foundations",
    "diff": "medium",
    "src": "Essay CH1 · Q4",
    "q": "Which of these instructions may run only in kernel mode?",
    "opts": [
      {
        "t": "Read the current time from the clock",
        "why": "Reading the clock is not privileged. The essay marks setting the timer as privileged, not reading it."
      },
      {
        "t": "Turn off interrupts",
        "why": ""
      },
      {
        "t": "Compare two numbers held in registers",
        "why": "Arithmetic on registers touches nothing the kernel owns, so user code may do it directly."
      },
      {
        "t": "Call a library function that formats a string",
        "why": "That is ordinary user code running in user mode; it never needs a privileged instruction."
      }
    ],
    "a": 1,
    "why": "Privileged instructions include turning interrupts off, setting the timer, clearing memory, issuing a trap, switching from user to kernel mode, changing the device-status table and touching an I/O device. In user mode the hardware refuses them, so a program must ask through a system call.",
    "id": 6
  },
  {
    "id": 7,
    "topic": "Structures",
    "diff": "easy",
    "src": "Sheet 1 · Q1.5",
    "q": "How does the kernel mode / user mode distinction protect the system?",
    "opts": [
      {
        "t": "User programs are encrypted, so they cannot be read by other programs",
        "why": "Encryption is not what dual-mode operation does; the mode bit controls which instructions may execute."
      },
      {
        "t": "The CPU runs only one program at a time, which prevents interference",
        "why": "Preventing interference is exactly what the OS must do while several programs are in memory, so this does not explain protection."
      },
      {
        "t": "Kernel mode slows the CPU down, which makes attacks harder",
        "why": "Speed has nothing to do with it. The protection comes from restricting privileged instructions."
      },
      {
        "t": "User programs run in a mode where privileged instructions are refused, so they cannot touch hardware directly",
        "why": ""
      }
    ],
    "a": 3,
    "why": "The hardware has a mode bit. In kernel mode every instruction is allowed; in user mode privileged instructions (setting the timer, disabling interrupts, direct I/O) are refused and must be requested through a system call."
  },
  {
    "id": 8,
    "topic": "Structures",
    "diff": "medium",
    "src": "Mid exam · Q1.9",
    "q": "What is a monolithic operating system?",
    "opts": [
      {
        "t": "An OS split into layers, where each layer may call only the one below it",
        "why": "That is the layered design, the opposite of monolithic."
      },
      {
        "t": "An OS where every service runs as a separate user process",
        "why": "That is a microkernel design, where services sit outside the kernel."
      },
      {
        "t": "An OS that runs only one program at a time",
        "why": "Monolithic describes how the kernel is built, not how many programs it can run."
      },
      {
        "t": "An OS with no structure: all functionality in a single static binary running in one address space",
        "why": ""
      }
    ],
    "a": 3,
    "why": "In the monolithic design everything (scheduling, memory, file systems, drivers) is compiled into one kernel binary in one address space: fast calls inside the kernel, but harder to debug and less isolated."
  },
  {
    "id": 9,
    "topic": "Structures",
    "diff": "medium",
    "src": "Sheet 2 · Q2.5",
    "q": "What is the main disadvantage of the layered approach to OS design?",
    "opts": [
      {
        "t": "Performance drops, because every request travels through several layers",
        "why": ""
      },
      {
        "t": "Each layer must be rewritten whenever a program is installed",
        "why": "Installing a program does not change the kernel's layers."
      },
      {
        "t": "Layers cannot be debugged at all",
        "why": "The opposite is true: layer-by-layer design is easier to debug, which is its main advantage."
      },
      {
        "t": "It forbids the use of device drivers",
        "why": "Drivers simply live in an appropriate layer; the design does not forbid them."
      }
    ],
    "a": 0,
    "why": "The layered approach is easier to design, debug and maintain because each layer depends only on the one below. The price is overhead: a single operation may cross many layers, so it is slower than a monolithic kernel."
  },
  {
    "topic": "Structures",
    "diff": "medium",
    "src": "CH2 summary · Microkernels / Essay CH2 · Q5",
    "q": "What is the trade-off of a microkernel design?",
    "opts": [
      {
        "t": "Every service moves into one large kernel, which is fast but hard to extend",
        "why": "That is a monolithic kernel, the opposite design."
      },
      {
        "t": "It removes the need for a kernel altogether",
        "why": "A microkernel still keeps a small core for the essential work; it does not remove the kernel."
      },
      {
        "t": "It only works on single-core machines",
        "why": "Nothing in the design limits it to one core. Mach runs on multicore systems."
      },
      {
        "t": "Most services move to user space, which is easier to extend and more reliable, but slower because components talk by message passing",
        "why": ""
      }
    ],
    "a": 3,
    "why": "A microkernel keeps only the minimum in kernel space and runs the rest as user-space servers, so less code can crash the system and the design is easier to port. The cost is performance, because every request becomes message passing between servers.",
    "id": 10
  },
  {
    "topic": "Structures",
    "diff": "medium",
    "src": "CH2 summary · Modules / Essay CH2 · Q4",
    "q": "Why do modern systems use loadable kernel modules?",
    "opts": [
      {
        "t": "To move the scheduler out of the kernel into user space",
        "why": "Modules are kernel code loaded on demand; they do not move the scheduler out of the kernel."
      },
      {
        "t": "To add a feature such as a device driver without rebuilding the kernel or rebooting",
        "why": ""
      },
      {
        "t": "To make every module run as a separate process",
        "why": "That describes user-space servers in a microkernel, not kernel modules."
      },
      {
        "t": "To remove the need for system calls",
        "why": "Modules still live in the kernel, and programs still reach them through system calls."
      }
    ],
    "a": 1,
    "why": "Loadable kernel modules give the flexibility of a layered design with better performance: a module is loaded or unloaded while the system runs, so Linux or Solaris can gain a driver without a new kernel build and without a reboot.",
    "id": 11
  },
  {
    "topic": "Structures",
    "diff": "hard",
    "src": "CH2 summary · Policy and Mechanism",
    "q": "A designer wants the timer to interrupt every 200 ms instead of every 100 ms, without rewriting the timer code. Which principle makes that possible?",
    "opts": [
      {
        "t": "Separating policy (what should be done) from mechanism (how it is done)",
        "why": ""
      },
      {
        "t": "Layering, because each layer only calls the layer below it",
        "why": "Layering organises the design, but it is the policy/mechanism split that lets a decision change without touching the code that carries it out."
      },
      {
        "t": "Using a microkernel, because it keeps the kernel small",
        "why": "A small kernel does not by itself let you change a timing decision."
      },
      {
        "t": "Caching the interrupt value in memory",
        "why": "Caching stores data for speed; it does not separate a decision from its implementation."
      }
    ],
    "a": 0,
    "why": "Policy is the decision (interrupt every 100 or 200 ms); mechanism is the code that carries it out (the timer). Keeping them apart means a policy can change later without redesigning the mechanism underneath it.",
    "id": 12
  },
  {
    "id": 13,
    "topic": "Services & calls",
    "diff": "easy",
    "src": "Sheet 2 · Q2.1 / Mid exam · Q2.A",
    "q": "What is the purpose of system calls?",
    "opts": [
      {
        "t": "To let the kernel run without any user programs",
        "why": "System calls are the interface to user programs; they exist so programs can ask for services."
      },
      {
        "t": "To let a program request a service from the kernel, such as opening a file or creating a process",
        "why": ""
      },
      {
        "t": "To translate source code into assembly",
        "why": "That is a compiler's job. A system call is a runtime request to the OS."
      },
      {
        "t": "To store the values of CPU registers while a program runs",
        "why": "Saving registers is part of a context switch, which the kernel performs, not the purpose of a system call."
      }
    ],
    "a": 1,
    "why": "A system call is the programming interface to the services the OS provides. It is the only controlled way for a user program to enter the kernel and reach the hardware."
  },
  {
    "id": 14,
    "topic": "Services & calls",
    "diff": "medium",
    "src": "Sheet 2 · Q2.2",
    "q": "Why is the command interpreter usually separate from the kernel?",
    "opts": [
      {
        "t": "Because it needs kernel mode to run commands",
        "why": "It runs in user mode; that is exactly why it can be kept outside the kernel."
      },
      {
        "t": "Because the kernel cannot read text from a keyboard",
        "why": "The kernel can read input; separation is a design choice, not a hardware limit."
      },
      {
        "t": "Because the shell must run before the OS starts",
        "why": "The shell starts after the kernel has booted; it cannot run without the OS underneath."
      },
      {
        "t": "Because a separate user-level shell can be changed or replaced without touching the kernel",
        "why": ""
      }
    ],
    "a": 3,
    "why": "Keeping the shell outside the kernel gives flexibility: a user can pick a different shell, and a bug in the shell cannot bring down the kernel, because the shell is an ordinary user process."
  },
  {
    "id": 15,
    "topic": "Services & calls",
    "diff": "medium",
    "src": "Sheet 2 · Q2.7",
    "q": "The services of an OS fall into two main categories. What are they?",
    "opts": [
      {
        "t": "Services for the CPU, and services for the disk",
        "why": "That splits by hardware device, not by the purpose of the service."
      },
      {
        "t": "Kernel services, and services the hardware performs alone",
        "why": "Hardware does not provide OS services by itself; everything passes through the kernel."
      },
      {
        "t": "Free services, and paid services",
        "why": "Cost has nothing to do with how OS services are classified."
      },
      {
        "t": "Services that help the user, and services that keep the system itself efficient",
        "why": ""
      }
    ],
    "a": 3,
    "why": "One group exists for the user's convenience (a friendly interface, program execution, I/O, files, communication). The other exists for the system's efficiency: sharing resources fairly and safely among many programs."
  },
  {
    "id": 16,
    "topic": "Services & calls",
    "diff": "medium",
    "src": "Sheet 2 · Q2.8 / Arabic plan · slide 5",
    "q": "How are parameters usually passed to the operating system when a system call needs more data than fits in registers?",
    "opts": [
      {
        "t": "By writing them into a file first",
        "why": "A file would be far too slow, and the OS would need another system call to read it."
      },
      {
        "t": "By broadcasting them on the system bus",
        "why": "The bus carries memory and device traffic; parameters are not broadcast on it."
      },
      {
        "t": "By pushing them onto the stack, which is the most common method",
        "why": ""
      },
      {
        "t": "By sending them as interrupts",
        "why": "An interrupt carries a signal, not a block of parameters."
      }
    ],
    "a": 2,
    "why": "There are three general methods: registers, a block or table in memory whose address is passed in a register, and the stack. The stack is the most commonly used one."
  },
  {
    "topic": "Services & calls",
    "diff": "easy",
    "src": "Sheet 1 (2026) · Q6 / CH2 summary · System Services",
    "q": "What separates system programs from application programs?",
    "opts": [
      {
        "t": "System programs give a convenient environment for development and execution; application programs are the ones users run to do their own work",
        "why": ""
      },
      {
        "t": "System programs are part of the hardware; application programs are software",
        "why": "Both are software. The hardware is the CPU, memory and devices, not any program."
      },
      {
        "t": "System programs run only in kernel mode and application programs only in user mode",
        "why": "Most system programs, such as a shell or a compiler, run in user mode. Only the kernel runs in kernel mode."
      },
      {
        "t": "There is no difference; the two names mean the same programs",
        "why": "The course separates them: system programs support running and developing programs, while applications are the user's own tasks."
      }
    ],
    "a": 0,
    "why": "System programs (file managers, compilers, editors, daemons, loaders) build the environment in which programs are written and run. Application programs are what the user actually came to do, and they are not part of the operating system.",
    "id": 17
  },
  {
    "topic": "Services & calls",
    "diff": "medium",
    "src": "CH2 summary · Linkers and Loaders / Sheet 2 (2026) · Q10",
    "q": "Which statement correctly separates the linker from the loader?",
    "opts": [
      {
        "t": "The linker loads the program into memory; the loader combines the object files",
        "why": "The jobs are the other way round: combine first at build time (linker), load second at run time (loader)."
      },
      {
        "t": "Both work only at build time and neither touches memory",
        "why": "Only the linker works at build time. The loader runs at every program start and places the program in memory."
      },
      {
        "t": "The linker combines object files and libraries into one executable before the program runs; the loader brings that executable into memory and starts it every time it runs",
        "why": ""
      },
      {
        "t": "The linker translates C into machine code",
        "why": "That is the compiler's job. The linker works on the object files the compiler already produced."
      }
    ],
    "a": 2,
    "why": "Build time: the compiler produces object files, the linker joins them with the libraries into one executable. Run time: the loader copies that executable into main memory, adjusts addresses (relocation) and starts it.",
    "id": 18
  },
  {
    "id": 19,
    "topic": "Processes",
    "diff": "easy",
    "src": "Sheet 3 · Q1",
    "q": "What is the difference between a program and a process?",
    "opts": [
      {
        "t": "A program runs in memory; a process is stored on disk",
        "why": "This is the other way round: the stored file is the program, the running copy is the process."
      },
      {
        "t": "A process is smaller than a program",
        "why": "Size is not the distinction. The same program can become many processes at once."
      },
      {
        "t": "They are the same thing, only the name changes",
        "why": "If they were the same, a single program could not run twice at the same time as two separate processes."
      },
      {
        "t": "A program is a passive set of instructions on disk; a process is that program in execution",
        "why": ""
      }
    ],
    "a": 3,
    "why": "The program is passive: instructions sitting on the disk. A process is active: that program loaded into memory with a program counter, registers and state. One program can produce many processes."
  },
  {
    "id": 20,
    "topic": "Processes",
    "diff": "medium",
    "src": "Sheet 3 · Q2 / Chaos deck · slide 6",
    "q": "Which section of a process in memory holds global and static variables?",
    "opts": [
      {
        "t": "Text",
        "why": "Text holds the program code itself, which is read-only."
      },
      {
        "t": "Data",
        "why": ""
      },
      {
        "t": "Heap",
        "why": "The heap holds memory allocated at run time, such as malloc() or new."
      },
      {
        "t": "Stack",
        "why": "The stack holds function calls, local variables and return addresses."
      }
    ],
    "a": 1,
    "why": "From top to bottom a process holds Stack, Heap, Data and Text. Data is for global and static variables; Text is the code, Heap is dynamic memory, Stack is calls and locals."
  },
  {
    "id": 21,
    "topic": "Processes",
    "diff": "easy",
    "src": "Sheet 3 · Q4",
    "q": "Which list gives the five process states?",
    "opts": [
      {
        "t": "Start, Load, Execute, Pause, Stop",
        "why": "These are made-up names; the OS textbook states are New, Ready, Running, Waiting and Terminated."
      },
      {
        "t": "Created, Queued, Dispatched, Blocked, Deleted",
        "why": "Close in meaning, but not the five states used in your sheets."
      },
      {
        "t": "New, Ready, Running, Waiting, Terminated",
        "why": ""
      },
      {
        "t": "New, Ready, Executing, Sleeping, Dead",
        "why": "Only partly right: the exam expects Running, Waiting and Terminated as the names."
      }
    ],
    "a": 2,
    "why": "New (being created), Ready (waiting for the CPU), Running (on the CPU), Waiting (blocked on I/O or an event), Terminated (finished)."
  },
  {
    "id": 22,
    "topic": "Processes",
    "diff": "medium",
    "src": "Sheet 3 · Q6",
    "q": "Which of these is NOT stored in a process control block (PCB)?",
    "opts": [
      {
        "t": "The full source code of the program",
        "why": ""
      },
      {
        "t": "The process state",
        "why": "The PCB always records whether the process is new, ready, running, waiting or terminated."
      },
      {
        "t": "The program counter",
        "why": "The PCB stores the program counter so execution can resume at the right instruction."
      },
      {
        "t": "CPU registers and memory information",
        "why": "Both are saved in the PCB: registers for resuming, memory limits for protection."
      }
    ],
    "a": 0,
    "why": "The PCB is the process's identity card: PID, state, program counter, registers, scheduling information, memory information and I/O status. The source code lives in the program file and its text section, not in the PCB."
  },
  {
    "id": 23,
    "topic": "Processes",
    "diff": "medium",
    "src": "Sheet 3 · Q8",
    "q": "What is the difference between the ready queue and the waiting queue?",
    "opts": [
      {
        "t": "The ready queue holds processes on disk; the waiting queue holds processes in memory",
        "why": "Both queues hold processes that are already in memory."
      },
      {
        "t": "The ready queue is for the OS; the waiting queue is for user programs",
        "why": "Queues are not split by who owns the process; they are split by what the process is waiting for."
      },
      {
        "t": "The ready queue holds processes waiting for the CPU; the waiting queue holds processes waiting for I/O or an event",
        "why": ""
      },
      {
        "t": "They are the same queue with two names",
        "why": "If they were the same, a process blocked on a disk read could be picked for the CPU immediately, which would be wrong."
      }
    ],
    "a": 2,
    "why": "A ready process can run and only needs the CPU. A waiting process cannot run at all until its I/O or event completes, and only then does it move to the ready queue."
  },
  {
    "id": 24,
    "topic": "Processes",
    "diff": "medium",
    "src": "Sheet 3 · Q12",
    "q": "What does the kernel do during a context switch?",
    "opts": [
      {
        "t": "It deletes the old process and creates a new one",
        "why": "Nothing is deleted: both processes stay alive, only the CPU changes hands."
      },
      {
        "t": "It saves the state of the current process in its PCB and loads the saved state of the next process",
        "why": ""
      },
      {
        "t": "It copies the whole memory of the old process to disk",
        "why": "That is swapping, which may happen under memory pressure, not part of a normal context switch."
      },
      {
        "t": "It restarts the computer to clear the registers",
        "why": "A restart would destroy every running program; a context switch is a routine, fast operation."
      }
    ],
    "a": 1,
    "why": "The kernel stores the running process's registers and program counter in its PCB, then restores the next process's saved values. The switch itself does no useful user work, which is why it is counted as overhead."
  },
  {
    "id": 25,
    "topic": "Processes",
    "diff": "hard",
    "src": "Sheet 3 · Q11 / Q13",
    "q": "Which pair correctly names the two inter-process communication models?",
    "opts": [
      {
        "t": "Paging and segmentation",
        "why": "Those are memory-management techniques, not ways for processes to talk."
      },
      {
        "t": "Polling and interrupts",
        "why": "Those describe how a CPU learns about a device, not how two processes exchange data."
      },
      {
        "t": "Buffering and spooling",
        "why": "Those are I/O techniques, not IPC models."
      },
      {
        "t": "Shared memory and message passing",
        "why": ""
      }
    ],
    "a": 3,
    "why": "In shared memory two processes map the same region and read and write it directly: very fast, but they must synchronise themselves. In message passing they exchange messages through the kernel: easier for small amounts of data and works across machines, but slower."
  },
  {
    "topic": "Processes",
    "diff": "medium",
    "src": "Process chapter · Schedulers / Sheet 3 · Q24-27",
    "q": "Which scheduler swaps a process out of main memory to reduce the memory load, then brings it back later?",
    "opts": [
      {
        "t": "The long-term scheduler (job scheduler)",
        "why": "The long-term scheduler decides which jobs are admitted from the disk pool. It controls the degree of multiprogramming but does not swap running processes out."
      },
      {
        "t": "The short-term scheduler (CPU scheduler)",
        "why": "The short-term scheduler picks the next process from the ready queue. It runs most often and never moves memory contents."
      },
      {
        "t": "The medium-term scheduler (swapper)",
        "why": ""
      },
      {
        "t": "The dispatcher",
        "why": "The dispatcher hands the CPU to the chosen process; it does not move processes between memory and disk."
      }
    ],
    "a": 2,
    "why": "Long-term admits jobs from the pool, medium-term (the swapper) removes processes from memory and later brings them back, short-term picks from the ready queue for the CPU.",
    "id": 26
  },
  {
    "topic": "Processes",
    "diff": "medium",
    "src": "Sheet 3 · Q37-39 / Q10-14",
    "q": "In UNIX a parent process calls fork(). What has it created?",
    "opts": [
      {
        "t": "A new thread inside the parent process",
        "why": "Threads are created inside one process. fork() creates a separate process with its own PID and address space."
      },
      {
        "t": "A new program loaded from disk into the parent's memory",
        "why": "That is exec(), which replaces the calling process's memory image with a new program."
      },
      {
        "t": "A new process that is a copy of the parent, with its own PID",
        "why": ""
      },
      {
        "t": "A message sent to another process",
        "why": "fork() creates a process. Sending data between processes is IPC, through shared memory or message passing."
      }
    ],
    "a": 2,
    "why": "fork() duplicates the calling process: parent and child get different PIDs, and the child may inherit resources. exec() then replaces that image with a new program, and wait() lets the parent block until the child terminates.",
    "id": 27
  },
  {
    "id": 28,
    "topic": "Threads",
    "diff": "easy",
    "src": "Sheet 4 · Q1 / Chaos deck · slide 10",
    "q": "What does each thread of the same process have on its own?",
    "opts": [
      {
        "t": "Its own stack, program counter and registers",
        "why": ""
      },
      {
        "t": "Its own copy of the program code",
        "why": "Code is shared: all threads of a process run the same program."
      },
      {
        "t": "Its own file table and open files",
        "why": "Open files belong to the process and are shared by its threads."
      },
      {
        "t": "Its own global variables",
        "why": "Globals live in the shared data section, which is why threads can corrupt each other's data without synchronisation."
      }
    ],
    "a": 0,
    "why": "A thread is the smallest unit of CPU execution. It carries its own stack, program counter and register set, but shares the code, data and open files of its process."
  },
  {
    "id": 29,
    "topic": "Threads",
    "diff": "easy",
    "src": "Sheet 4 · Q4",
    "q": "Which of these is a benefit of multithreading?",
    "opts": [
      {
        "t": "Each thread gets its own separate address space",
        "why": "Separate address spaces belong to processes; sharing one is the point of threads."
      },
      {
        "t": "Threads remove the need for any synchronisation",
        "why": "The opposite: sharing memory between threads is exactly why synchronisation is needed."
      },
      {
        "t": "Threads make the CPU run at a higher clock speed",
        "why": "Threads do not change clock speed; they let the existing cores be used better."
      },
      {
        "t": "Better responsiveness, resource sharing and lower overhead than creating new processes",
        "why": ""
      }
    ],
    "a": 3,
    "why": "Multithreading improves responsiveness (one thread keeps the interface alive), shares resources naturally, costs less to create than a process, and uses multicore machines properly."
  },
  {
    "id": 30,
    "topic": "Threads",
    "diff": "medium",
    "src": "Sheet 4 · Q10",
    "q": "In the many-to-one threading model, what is the main limitation?",
    "opts": [
      {
        "t": "Many user threads map to one kernel thread, so they cannot run in parallel and one blocking call stops them all",
        "why": ""
      },
      {
        "t": "Each user thread needs its own kernel thread, which is expensive",
        "why": "That is the one-to-one model, where the cost is the overhead of many kernel threads."
      },
      {
        "t": "The model allows no threads at all",
        "why": "It allows many user threads; the problem is that the kernel sees only one."
      },
      {
        "t": "Threads cannot share memory in this model",
        "why": "Sharing memory comes from belonging to the same process, not from the threading model."
      }
    ],
    "a": 0,
    "why": "The kernel schedules only one thread, so the many user threads take turns on a single core and no true parallelism is possible. If one makes a blocking system call, the whole process stops."
  },
  {
    "id": 31,
    "topic": "Threads",
    "diff": "medium",
    "src": "Sheet 4 · Q11",
    "q": "What is true of the one-to-one threading model?",
    "opts": [
      {
        "t": "All user threads share a single kernel thread",
        "why": "That is many-to-one, where parallelism is impossible."
      },
      {
        "t": "Each user thread gets its own kernel thread, so true parallelism works but overhead is higher",
        "why": ""
      },
      {
        "t": "It cannot run on a multicore CPU",
        "why": "It is the model that uses multicores best, because the kernel can schedule several threads at once."
      },
      {
        "t": "It removes the need for thread libraries",
        "why": "The library still creates the threads; it simply asks the kernel for one thread each time."
      }
    ],
    "a": 1,
    "why": "One kernel thread per user thread means the OS can run several threads on several cores at the same time. The cost is one kernel thread per user thread, which is heavier than many-to-one."
  },
  {
    "topic": "Threads",
    "diff": "medium",
    "src": "Final exam 2026 · Q3.E / Sheet 4",
    "q": "What is a kernel thread?",
    "opts": [
      {
        "t": "A thread that runs only in user mode, managed by a library with no kernel help",
        "why": "That is a user-level thread. The kernel knows nothing about it."
      },
      {
        "t": "A thread tied to one CPU core for its whole life",
        "why": "Threads can be migrated between cores. Affinity is a scheduling policy, not what makes a thread a kernel thread."
      },
      {
        "t": "A thread the operating system itself creates and schedules, so the kernel can run several things at once",
        "why": ""
      },
      {
        "t": "A process that has no threads at all",
        "why": "A kernel thread is a thread. Every process has at least one thread, so a process with none does not exist."
      }
    ],
    "a": 2,
    "why": "Kernel threads are created and scheduled by the operating system, so blocking one does not block its whole process and the kernel can use several cores for its own work. User-level threads are managed by a library and are invisible to the kernel.",
    "id": 32
  },
  {
    "id": 33,
    "topic": "Scheduling",
    "diff": "easy",
    "src": "Sheet 5 · Q1",
    "q": "What is the difference between the CPU scheduler and the dispatcher?",
    "opts": [
      {
        "t": "The scheduler gives the CPU to a process; the dispatcher chooses it",
        "why": "This is the other way round: choose first, then hand over."
      },
      {
        "t": "They are the same component with two names",
        "why": "They do different jobs: selection in the scheduler, the actual switch in the dispatcher."
      },
      {
        "t": "The scheduler works on disk; the dispatcher works in memory",
        "why": "Both are kernel code working on processes in memory; neither manages the disk."
      },
      {
        "t": "The scheduler chooses which process runs next; the dispatcher hands the CPU to it",
        "why": ""
      }
    ],
    "a": 3,
    "why": "The scheduler picks one process from the ready queue. The dispatcher then performs the context switch, switches to user mode and jumps to the right place in the program. The time this takes is the dispatch latency."
  },
  {
    "id": 34,
    "topic": "Scheduling",
    "diff": "easy",
    "src": "Sheet 5 · Q6",
    "q": "What distinguishes preemptive from non-preemptive scheduling?",
    "opts": [
      {
        "t": "In preemptive scheduling the OS can take the CPU away from a running process; in non-preemptive it cannot",
        "why": ""
      },
      {
        "t": "Preemptive scheduling is only used in batch systems",
        "why": "It is the norm in interactive systems such as Windows and Linux, which need quick response."
      },
      {
        "t": "Non-preemptive scheduling gives shorter response times",
        "why": "The opposite: a long job can hold the CPU and everyone else waits."
      },
      {
        "t": "Preemptive scheduling means processes choose their own time slice",
        "why": "The OS decides when to preempt; processes do not set their own slices."
      }
    ],
    "a": 0,
    "why": "Non-preemptive scheduling lets a process keep the CPU until it finishes or blocks. Preemptive scheduling interrupts it, usually when its time quantum ends or a higher-priority process arrives."
  },
  {
    "id": 35,
    "topic": "Scheduling",
    "diff": "medium",
    "src": "Sheet 5 · Q8 / Chaos deck · slide 11",
    "q": "What is the convoy effect in FCFS scheduling?",
    "opts": [
      {
        "t": "Long processes are starved because short ones keep arriving",
        "why": "Starvation of long jobs is the problem of SJF and priority scheduling, not FCFS."
      },
      {
        "t": "Processes finish in the reverse of their arrival order",
        "why": "FCFS finishes in arrival order by definition."
      },
      {
        "t": "Short processes wait behind one long process, so average waiting time becomes very large",
        "why": ""
      },
      {
        "t": "The CPU sits idle while the queue is empty",
        "why": "An idle CPU with an empty queue is not the convoy effect; the convoy effect is about waiting behind a long job."
      }
    ],
    "a": 2,
    "why": "FCFS is first come, first served, so one long CPU-bound process at the front holds everyone up. Short jobs pile up behind it like cars behind a slow lorry, which is why FCFS has very long average waiting times."
  },
  {
    "id": 36,
    "topic": "Scheduling",
    "diff": "medium",
    "src": "Sheet 5 · Q9",
    "q": "Which scheduling algorithm gives the minimum average waiting time for a given set of processes?",
    "opts": [
      {
        "t": "FCFS",
        "why": "FCFS is simple but suffers the convoy effect, so its average waiting time is long."
      },
      {
        "t": "Shortest Job First (SJF)",
        "why": ""
      },
      {
        "t": "Round Robin with a very large quantum",
        "why": "A very large quantum behaves like FCFS, so it inherits the same long waiting times."
      },
      {
        "t": "Priority scheduling with fixed priorities",
        "why": "Priority scheduling can be good, but it can starve low-priority jobs and it is not optimal for average waiting time."
      }
    ],
    "a": 1,
    "why": "SJF runs the shortest job first, so it is provably optimal for average waiting time. Its practical problem is that the next burst length is hard to know in advance, so it is usually estimated."
  },
  {
    "id": 37,
    "topic": "Scheduling",
    "diff": "medium",
    "src": "Sheet 5 · Q11",
    "q": "Priority scheduling can starve low-priority processes. What is the standard solution?",
    "opts": [
      {
        "t": "Giving every process the same priority",
        "why": "Equal priorities remove the point of priority scheduling and turn it into something closer to FCFS."
      },
      {
        "t": "Increasing the time quantum",
        "why": "A bigger quantum affects Round Robin response time; it does nothing for a starved low-priority job."
      },
      {
        "t": "Aging: gradually raise the priority of a process the longer it waits",
        "why": ""
      },
      {
        "t": "Restarting the system when starvation happens",
        "why": "A restart loses all work and fixes nothing: the same pattern would repeat."
      }
    ],
    "a": 2,
    "why": "Aging increases the priority of a waiting process step by step, so eventually it becomes high enough to run. That is why priority scheduling is paired with aging."
  },
  {
    "id": 38,
    "topic": "Scheduling",
    "diff": "medium",
    "src": "Sheet 5 · Q12",
    "q": "Round Robin scheduling is like FCFS except for one thing. What is it?",
    "opts": [
      {
        "t": "The shortest job is always chosen first",
        "why": "That is SJF, which needs burst lengths that Round Robin does not use."
      },
      {
        "t": "The highest priority process is always chosen first",
        "why": "That is priority scheduling; Round Robin treats all processes equally."
      },
      {
        "t": "Processes are allowed to keep the CPU until they finish",
        "why": "That is exactly FCFS, the algorithm Round Robin is being compared with."
      },
      {
        "t": "CPU bursts are limited to a fixed time quantum, and the process goes to the back of the queue if it is not finished",
        "why": ""
      }
    ],
    "a": 3,
    "why": "Round Robin is FCFS plus a time quantum. Each process runs for at most one quantum; if it is not done it returns to the tail of the ready queue. That gives fair, quick response, but a very small quantum means many context switches."
  },
  {
    "topic": "Scheduling",
    "diff": "medium",
    "src": "Final exam 2026 · Q4.C / Sheet 5",
    "q": "How does turnaround time differ from waiting time?",
    "opts": [
      {
        "t": "Turnaround time is only the time in the ready queue; waiting time is the whole time from submission to completion",
        "why": "That is the two definitions swapped."
      },
      {
        "t": "They are the same thing, measured from the first instruction",
        "why": "Waiting time leaves out the time the process actually runs; turnaround includes it."
      },
      {
        "t": "Turnaround time is the whole time from submission to completion; waiting time is only the time spent in the ready queue",
        "why": ""
      },
      {
        "t": "Turnaround time counts only I/O time and waiting time counts only CPU time",
        "why": "Neither definition separates I/O from CPU. Both cover the life of the process, in different ways."
      }
    ],
    "a": 2,
    "why": "Turnaround = completion time - arrival time, so it contains waiting, running and I/O. Waiting time is only the total time spent in the ready queue, so it is always smaller.",
    "id": 39
  },
  {
    "topic": "Scheduling",
    "diff": "hard",
    "src": "Final exam 2026 · Q4.F",
    "q": "Four processes all arrive at time 0: P1 = 10, P2 = 1, P3 = 2, P4 = 1. Non-preemptive SJF runs them P2, P4, P3, P1. What are the average waiting times for SJF and for FCFS in the order P1, P2, P3, P4?",
    "opts": [
      {
        "t": "SJF = 8.5 and FCFS = 1.75, so FCFS is better",
        "why": "That inverts the result. Running the short jobs first is exactly what pulls the average down."
      },
      {
        "t": "SJF = 1.75 and FCFS = 8.5, so SJF is far better",
        "why": ""
      },
      {
        "t": "Both are 1.75, because all four arrive at the same time",
        "why": "Arriving together does not make the two orders equal. The order changes every waiting time after the first job."
      },
      {
        "t": "SJF = 3.5 and FCFS = 5.5",
        "why": "Those numbers do not come from these waits. The sums are 7 and 34 over four processes."
      }
    ],
    "a": 1,
    "why": "SJF: waits 0, 1, 2, 4 sum to 7, average 1.75. FCFS: waits 0, 10, 11, 13 sum to 34, average 8.5. Same jobs, same total time, very different waiting times.",
    "id": 40
  }
];

const DIGITAL_QUESTIONS = [
  {
    "topic": "Number systems",
    "diff": "easy",
    "src": "Review deck · Number systems",
    "q": "What is the base of the hexadecimal number system?",
    "opts": [
      {
        "t": "8",
        "why": "Base 8 is octal, whose digits stop at 7."
      },
      {
        "t": "10",
        "why": "Base 10 is decimal, the everyday system."
      },
      {
        "t": "16",
        "why": ""
      },
      {
        "t": "2",
        "why": "Base 2 is binary, the system the hardware itself uses."
      }
    ],
    "a": 2,
    "why": "Hexadecimal has sixteen symbols: 0-9 and A-F. That is why one hex digit maps to exactly four binary bits.",
    "id": 1
  },
  {
    "topic": "Number systems",
    "diff": "medium",
    "src": "Review deck · Binary to octal",
    "q": "What is the octal equivalent of the binary number 101101?",
    "opts": [
      {
        "t": "45",
        "why": "45 would come from grouping wrongly; 101 101 is 5 and 5, not 4 and 5."
      },
      {
        "t": "55",
        "why": ""
      },
      {
        "t": "65",
        "why": "65 would need the left group to be 110, but the digits are 101."
      },
      {
        "t": "101101",
        "why": "That is the binary number unchanged; octal uses only the digits 0-7."
      }
    ],
    "a": 1,
    "why": "Group from the right in threes: 101 101. Each group is 5, so the octal number is 55.",
    "id": 2
  },
  {
    "topic": "Number systems",
    "diff": "medium",
    "src": "Review deck · Octal to decimal",
    "q": "What is the decimal value of the octal number 17?",
    "opts": [
      {
        "t": "17",
        "why": "Seventeen would be the value only in decimal; in octal the digits are weighted by powers of 8."
      },
      {
        "t": "23",
        "why": "23 comes from treating 1 as 16 and 7 as 7 but adding wrongly; 16 + 7 is 23 only if you weight 7 by 8."
      },
      {
        "t": "9",
        "why": "9 comes from adding the digits; place value is what matters."
      },
      {
        "t": "15",
        "why": ""
      }
    ],
    "a": 3,
    "why": "1 x 8^1 + 7 x 8^0 = 8 + 7 = 15.",
    "id": 3
  },
  {
    "topic": "Number systems",
    "diff": "hard",
    "src": "Essay review · hexadecimal conversion",
    "q": "What is the decimal value of the hexadecimal number 1E2?",
    "opts": [
      {
        "t": "242",
        "why": "242 treats E as 2; E is the hex digit for fourteen."
      },
      {
        "t": "1E2",
        "why": "That is the hex number itself, not its decimal value."
      },
      {
        "t": "482",
        "why": ""
      },
      {
        "t": "226",
        "why": "226 drops the 256 place of the leading 1."
      }
    ],
    "a": 2,
    "why": "1 x 256 + 14 x 16 + 2 x 1 = 256 + 224 + 2 = 482. E stands for 14.",
    "id": 4
  },
  {
    "topic": "Number systems",
    "diff": "easy",
    "src": "Sheet 1 · decimal to binary",
    "q": "What is the decimal number 25 in binary?",
    "opts": [
      {
        "t": "10011",
        "why": "10011 is 19; the bits are in the wrong places."
      },
      {
        "t": "11010",
        "why": "11010 is 26, one too many."
      },
      {
        "t": "10101",
        "why": "10101 is 21; the 8 and 1 places alone are not enough."
      },
      {
        "t": "11001",
        "why": ""
      }
    ],
    "a": 3,
    "why": "25 = 16 + 8 + 1, so the bits are 1 1 0 0 1: 16, 8, 0, 0, 1.",
    "id": 5
  },
  {
    "topic": "Number systems",
    "diff": "hard",
    "src": "Essay review · fractional binary",
    "q": "What is the decimal value of the binary number 1011.011?",
    "opts": [
      {
        "t": "11.375",
        "why": ""
      },
      {
        "t": "11.3",
        "why": "0.3 is a decimal fraction; the binary fraction .011 is three eighths, not three tenths."
      },
      {
        "t": "13.375",
        "why": "13 would mean the leading bits were 1101, but they are 1011."
      },
      {
        "t": "11.75",
        "why": "11.75 would be .11 in binary; .011 adds only three eighths."
      }
    ],
    "a": 0,
    "why": "Integer part 1011 = 8 + 2 + 1 = 11. Fraction .011 = 0 + 1/4 + 1/8 = 0.375. Together 11.375.",
    "id": 6
  },
  {
    "topic": "Number systems",
    "diff": "medium",
    "src": "Essay review · hexadecimal limits",
    "q": "What is the largest value a two-digit hexadecimal number can hold?",
    "opts": [
      {
        "t": "99",
        "why": "99 is the largest two-digit decimal number, not hexadecimal."
      },
      {
        "t": "255",
        "why": ""
      },
      {
        "t": "128",
        "why": "128 is a single bit position in binary, not the top of a two-digit hex range."
      },
      {
        "t": "256",
        "why": "256 needs three hex digits (100); two digits reach only 255."
      }
    ],
    "a": 1,
    "why": "The largest two-digit hex number is FF: 15 x 16 + 15 = 255, one less than 16^2.",
    "id": 7
  },
  {
    "topic": "Number systems",
    "diff": "easy",
    "src": "Review deck · binary and hex",
    "q": "How many binary bits does one hexadecimal digit represent?",
    "opts": [
      {
        "t": "3",
        "why": "Three bits give octal, which is why octal groups in threes."
      },
      {
        "t": "8",
        "why": "Eight bits is a byte, two hex digits."
      },
      {
        "t": "2",
        "why": "Two bits give only four values, far fewer than sixteen."
      },
      {
        "t": "4",
        "why": ""
      }
    ],
    "a": 3,
    "why": "16 = 2^4, so each hex digit is exactly four bits: F is 1111.",
    "id": 8
  },
  {
    "topic": "Binary arithmetic",
    "diff": "medium",
    "src": "Essay review · binary addition",
    "q": "Add the binary numbers 101101 and 011011.",
    "opts": [
      {
        "t": "1001000",
        "why": ""
      },
      {
        "t": "111000",
        "why": "That drops the final carry out of the top bit."
      },
      {
        "t": "100010",
        "why": "That is the difference of the two numbers, not their sum."
      },
      {
        "t": "1001100",
        "why": "That is one bit too wide and does not match 45 + 27."
      }
    ],
    "a": 0,
    "why": "45 + 27 = 72, and 72 in binary is 1001000.",
    "id": 9
  },
  {
    "topic": "Binary arithmetic",
    "diff": "medium",
    "src": "Essay review · binary subtraction",
    "q": "Subtract 001011 from 101101.",
    "opts": [
      {
        "t": "110000",
        "why": "That would be the sum of the two numbers."
      },
      {
        "t": "100010",
        "why": ""
      },
      {
        "t": "100110",
        "why": "That comes from borrowing wrongly in the low bits."
      },
      {
        "t": "1010",
        "why": "That drops two low bits; the result must stay in the same width."
      }
    ],
    "a": 1,
    "why": "45 - 11 = 34, and 34 is 100010.",
    "id": 10
  },
  {
    "topic": "Binary arithmetic",
    "diff": "medium",
    "src": "Review deck · 2's complement",
    "q": "What is the 2's complement of the 4-bit number 0101?",
    "opts": [
      {
        "t": "1011",
        "why": ""
      },
      {
        "t": "1010",
        "why": "1010 is only the 1's complement; 2's complement adds one."
      },
      {
        "t": "0101",
        "why": "That is the original number unchanged."
      },
      {
        "t": "1101",
        "why": "1101 would come from adding one to 1100, not to 1010."
      }
    ],
    "a": 0,
    "why": "Invert the bits (1010) then add 1: 1011. That is -5 in four-bit 2's complement.",
    "id": 11
  },
  {
    "topic": "Binary arithmetic",
    "diff": "easy",
    "src": "Essay review · 1's complement",
    "q": "What is the 1's complement of 1010?",
    "opts": [
      {
        "t": "0110",
        "why": "0110 is the 2's complement, after adding one."
      },
      {
        "t": "1010",
        "why": "The number cannot be its own 1's complement."
      },
      {
        "t": "0101",
        "why": ""
      },
      {
        "t": "1111",
        "why": "1111 comes from setting every bit to 1, not from inverting."
      }
    ],
    "a": 2,
    "why": "The 1's complement flips every bit: 1 becomes 0 and 0 becomes 1, giving 0101.",
    "id": 12
  },
  {
    "topic": "Binary arithmetic",
    "diff": "medium",
    "src": "Essay review · signed numbers",
    "q": "How do you recognise a negative number in signed binary?",
    "opts": [
      {
        "t": "It contains at least one 1",
        "why": "Almost every number contains a 1; that says nothing about the sign."
      },
      {
        "t": "Its least significant bit is 1",
        "why": "The least significant bit decides odd or even, not the sign."
      },
      {
        "t": "It is longer than the positive numbers",
        "why": "Signed numbers keep the same width; the leftmost bit carries the sign."
      },
      {
        "t": "Its most significant bit is 1",
        "why": ""
      }
    ],
    "a": 3,
    "why": "In sign-magnitude and in 1's and 2's complement, the leftmost bit is the sign bit: 1 means negative.",
    "id": 13
  },
  {
    "topic": "Binary arithmetic",
    "diff": "hard",
    "src": "Review deck · 2's complement range",
    "q": "What range of signed values fits in four bits using 2's complement?",
    "opts": [
      {
        "t": "-8 to +7",
        "why": ""
      },
      {
        "t": "-7 to +7",
        "why": "That is the 1's complement range, which has two zeros and one value fewer."
      },
      {
        "t": "0 to 15",
        "why": "That is the unsigned range of four bits."
      },
      {
        "t": "-16 to +15",
        "why": "That is the range of five bits, not four."
      }
    ],
    "a": 0,
    "why": "With n bits, 2's complement covers -2^(n-1) to 2^(n-1) - 1. For n = 4 that is -8 to +7.",
    "id": 14
  },
  {
    "topic": "Binary arithmetic",
    "diff": "hard",
    "src": "Essay review · binary multiplication",
    "q": "Multiply the binary numbers 01001 and 01011.",
    "opts": [
      {
        "t": "101101",
        "why": "That is the sum of the two numbers, not the product."
      },
      {
        "t": "110011",
        "why": "That is one bit short: 99 needs seven bits."
      },
      {
        "t": "1001011",
        "why": "That is 75, which is not 9 x 11."
      },
      {
        "t": "1100011",
        "why": ""
      }
    ],
    "a": 3,
    "why": "9 x 11 = 99, and 99 in binary is 1100011.",
    "id": 15
  },
  {
    "topic": "Binary codes",
    "diff": "easy",
    "src": "Sheet 1 · BCD",
    "q": "How many bits does one decimal digit take in BCD?",
    "opts": [
      {
        "t": "3",
        "why": "Three bits cannot hold the digits 8 and 9."
      },
      {
        "t": "4",
        "why": ""
      },
      {
        "t": "8",
        "why": "Eight bits would hold two BCD digits, one byte."
      },
      {
        "t": "2",
        "why": "Two bits hold only 0-3."
      }
    ],
    "a": 1,
    "why": "BCD stores each decimal digit in its own four bits, so 25 becomes 0010 0101.",
    "id": 16
  },
  {
    "topic": "Binary codes",
    "diff": "medium",
    "src": "Essay review · word size",
    "q": "How many bits are in a double word?",
    "opts": [
      {
        "t": "16",
        "why": "16 bits is a single word."
      },
      {
        "t": "8",
        "why": "8 bits is a byte, half a word."
      },
      {
        "t": "32",
        "why": ""
      },
      {
        "t": "64",
        "why": "64 bits is a quad word, four words."
      }
    ],
    "a": 2,
    "why": "A word is 16 bits in this course, so a double word is 2 x 16 = 32 bits.",
    "id": 17
  },
  {
    "topic": "Logic gates",
    "diff": "easy",
    "src": "Review deck · universal gates",
    "q": "Which gates are called universal gates?",
    "opts": [
      {
        "t": "AND and OR",
        "why": "AND and OR cannot build a NOT on their own, so they are not universal."
      },
      {
        "t": "NAND and NOR",
        "why": ""
      },
      {
        "t": "XOR and XNOR",
        "why": "XOR and XNOR are useful but cannot produce a plain NOT from a single input pair either."
      },
      {
        "t": "NOT and AND",
        "why": "NOT and AND together miss the OR function."
      }
    ],
    "a": 1,
    "why": "NAND alone and NOR alone can each build NOT, AND and OR, so either one can implement any circuit.",
    "id": 18
  },
  {
    "topic": "Logic gates",
    "diff": "easy",
    "src": "Review deck · XOR",
    "q": "When does an XOR gate output 1?",
    "opts": [
      {
        "t": "When both inputs are 1",
        "why": "That is AND. XOR gives 0 when both inputs are 1."
      },
      {
        "t": "When its inputs are different",
        "why": ""
      },
      {
        "t": "When both inputs are 0",
        "why": "That is a NOR condition; XOR gives 0 for 0,0."
      },
      {
        "t": "When at least one input is 1",
        "why": "That is OR, which also gives 1 for 1,1."
      }
    ],
    "a": 1,
    "why": "XOR is the exclusive OR: its output is 1 only when the inputs differ, which is why it is used for parity and addition.",
    "id": 19
  },
  {
    "topic": "Logic gates",
    "diff": "easy",
    "src": "Review deck · XNOR",
    "q": "What is the primary function of an XNOR gate?",
    "opts": [
      {
        "t": "It outputs 1 when its inputs differ",
        "why": "That is XOR, the exact opposite."
      },
      {
        "t": "It inverts a single input",
        "why": "That is a NOT gate, which has one input."
      },
      {
        "t": "It outputs 1 when its inputs are equal",
        "why": ""
      },
      {
        "t": "It adds two bits with a carry",
        "why": "Addition needs a half adder built from XOR and AND, not a single XNOR."
      }
    ],
    "a": 2,
    "why": "XNOR is the complement of XOR: equal inputs give 1, different inputs give 0. It is used as an equality detector.",
    "id": 20
  },
  {
    "topic": "Logic gates",
    "diff": "easy",
    "src": "Review deck · NOT gate",
    "q": "What is the primary function of a NOT gate?",
    "opts": [
      {
        "t": "It adds two inputs",
        "why": "Adding is arithmetic; NOT only inverts."
      },
      {
        "t": "It outputs 1 only when both inputs are 1",
        "why": "That is AND."
      },
      {
        "t": "It stores a bit until the next clock",
        "why": "Storing a bit is a latch or flip-flop, not a gate."
      },
      {
        "t": "It inverts its single input",
        "why": ""
      }
    ],
    "a": 3,
    "why": "NOT is the inverter: 0 becomes 1 and 1 becomes 0. It has one input and one output.",
    "id": 21
  },
  {
    "topic": "Logic gates",
    "diff": "easy",
    "src": "Review deck · OR gate",
    "q": "When is the output of an OR gate 1?",
    "opts": [
      {
        "t": "When at least one input is 1",
        "why": ""
      },
      {
        "t": "Only when all inputs are 1",
        "why": "That is AND."
      },
      {
        "t": "Only when all inputs are 0",
        "why": "That is the one case where OR gives 0."
      },
      {
        "t": "When the inputs differ",
        "why": "That is XOR."
      }
    ],
    "a": 0,
    "why": "OR gives 1 if any input is 1, and 0 only when every input is 0. It can have two or more inputs.",
    "id": 22
  },
  {
    "topic": "Boolean algebra",
    "diff": "medium",
    "src": "Review deck · De Morgan",
    "q": "Which expression is De Morgan's theorem applied to (A + B)'?",
    "opts": [
      {
        "t": "A' + B'",
        "why": "That is the complement of A.B, not of A+B."
      },
      {
        "t": "A . B",
        "why": "That drops the inversion entirely."
      },
      {
        "t": "A' . B'",
        "why": ""
      },
      {
        "t": "(A . B)'",
        "why": "That is the same expression written differently, not simplified."
      }
    ],
    "a": 2,
    "why": "De Morgan: the complement of a sum is the product of the complements, (A + B)' = A' . B'. The other form is (A . B)' = A' + B'.",
    "id": 23
  },
  {
    "topic": "Boolean algebra",
    "diff": "easy",
    "src": "Review deck · identity law",
    "q": "What does the identity law say about A + 0?",
    "opts": [
      {
        "t": "It equals 0",
        "why": "Adding 0 cannot remove A."
      },
      {
        "t": "It equals 1",
        "why": "1 would be A + 1, not A + 0."
      },
      {
        "t": "It equals A",
        "why": ""
      },
      {
        "t": "It equals A'",
        "why": "Nothing inverts A here."
      }
    ],
    "a": 2,
    "why": "OR with 0 changes nothing, and AND with 1 changes nothing: A + 0 = A and A . 1 = A.",
    "id": 24
  },
  {
    "topic": "Boolean algebra",
    "diff": "medium",
    "src": "Review deck · Boolean laws",
    "q": "What is A . A' equal to?",
    "opts": [
      {
        "t": "1",
        "why": "1 is A + A', not A . A'."
      },
      {
        "t": "A",
        "why": "A cannot be both itself and its complement."
      },
      {
        "t": "A'",
        "why": "The same objection applies to A'."
      },
      {
        "t": "0",
        "why": ""
      }
    ],
    "a": 3,
    "why": "A variable and its complement can never both be 1, so their AND is always 0. Their OR is always 1.",
    "id": 25
  },
  {
    "topic": "Boolean algebra",
    "diff": "hard",
    "src": "Review deck · simplification",
    "q": "Simplify A + A'B.",
    "opts": [
      {
        "t": "A",
        "why": "That drops B, which still matters when A is 0."
      },
      {
        "t": "A + B",
        "why": ""
      },
      {
        "t": "A' + B",
        "why": "That inverts A, which changes the function."
      },
      {
        "t": "AB",
        "why": "That is smaller than the original function and loses cases."
      }
    ],
    "a": 1,
    "why": "A + A'B = (A + A')(A + B) = 1 . (A + B) = A + B. This is the absorption rule.",
    "id": 26
  },
  {
    "topic": "Boolean algebra",
    "diff": "easy",
    "src": "Review deck · Boolean algebra purpose",
    "q": "What is the main goal of simplifying a Boolean expression?",
    "opts": [
      {
        "t": "Fewer gates and a cheaper, faster circuit",
        "why": ""
      },
      {
        "t": "Making the expression longer so it is easier to read",
        "why": "A longer expression means more gates, the opposite of the goal."
      },
      {
        "t": "Changing the truth table",
        "why": "Simplification must keep the same truth table; only the circuit changes."
      },
      {
        "t": "Removing the need for a power supply",
        "why": "Every circuit needs power; simplification cannot change that."
      }
    ],
    "a": 0,
    "why": "A simplified expression uses fewer gates, which means lower cost, less power and less delay, while the truth table stays exactly the same.",
    "id": 27
  },
  {
    "topic": "K-map",
    "diff": "medium",
    "src": "Review deck · K-map size",
    "q": "How many cells does a three-variable Karnaugh map have?",
    "opts": [
      {
        "t": "8",
        "why": ""
      },
      {
        "t": "6",
        "why": "6 is not a power of two, so it cannot hold every combination."
      },
      {
        "t": "4",
        "why": "4 cells is a two-variable map."
      },
      {
        "t": "16",
        "why": "16 cells is a four-variable map."
      }
    ],
    "a": 0,
    "why": "A K-map has one cell per input combination, so n variables need 2^n cells: 2^3 = 8.",
    "id": 28
  },
  {
    "topic": "K-map",
    "diff": "medium",
    "src": "Review deck · K-map grouping",
    "q": "Which group sizes are allowed when grouping cells in a K-map?",
    "opts": [
      {
        "t": "Any number of adjacent cells",
        "why": "A group of 3 or 5 does not correspond to a single product term."
      },
      {
        "t": "Powers of two: 1, 2, 4, 8 and so on",
        "why": ""
      },
      {
        "t": "Only groups of 4",
        "why": "Groups of 1, 2 and 8 are valid too."
      },
      {
        "t": "Only the whole map",
        "why": "Taking the whole map would leave one term and lose the function."
      }
    ],
    "a": 1,
    "why": "Each group must contain 1, 2, 4, 8 ... cells so that the variables that change cancel out, leaving one product term per group.",
    "id": 29
  },
  {
    "topic": "K-map",
    "diff": "hard",
    "src": "Review deck · K-map adjacency",
    "q": "What must be true of two adjacent cells in a K-map?",
    "opts": [
      {
        "t": "They differ in every variable",
        "why": "Cells that differ in every variable cannot be grouped to cancel anything."
      },
      {
        "t": "They have the same binary value",
        "why": "Identical cells would be the same cell."
      },
      {
        "t": "They are always in the same row",
        "why": "Adjacency works across rows, columns and around the edges."
      },
      {
        "t": "They differ in exactly one variable",
        "why": ""
      }
    ],
    "a": 3,
    "why": "The map is laid out in Gray code so neighbours differ in one bit; that single difference is what disappears when the cells are grouped.",
    "id": 30
  },
  {
    "topic": "K-map",
    "diff": "medium",
    "src": "Review deck · SOP and POS",
    "q": "In a K-map, which cells are grouped to build the SOP form?",
    "opts": [
      {
        "t": "The cells holding 1",
        "why": ""
      },
      {
        "t": "The cells holding 0",
        "why": "Grouping the 0s gives the POS form, not the SOP."
      },
      {
        "t": "The cells on the diagonal",
        "why": "Diagonals are not adjacent in a K-map."
      },
      {
        "t": "Every cell in the map",
        "why": "Grouping everything would collapse the function to 1."
      }
    ],
    "a": 0,
    "why": "SOP (sum of products) comes from grouping the 1s into minterms; POS (product of sums) comes from grouping the 0s into maxterms.",
    "id": 31
  },
  {
    "topic": "Combinational",
    "diff": "easy",
    "src": "Review deck · half adder",
    "q": "How many inputs and outputs does a half adder have?",
    "opts": [
      {
        "t": "3 inputs and 2 outputs",
        "why": "Three inputs describes a full adder, which also takes a carry in."
      },
      {
        "t": "2 inputs and 1 output",
        "why": "A half adder must output both sum and carry."
      },
      {
        "t": "1 input and 2 outputs",
        "why": "Two bits must be added, so there are two inputs."
      },
      {
        "t": "2 inputs and 2 outputs",
        "why": ""
      }
    ],
    "a": 3,
    "why": "A half adder adds two bits A and B and produces Sum (A XOR B) and Carry (A AND B).",
    "id": 32
  },
  {
    "topic": "Combinational",
    "diff": "easy",
    "src": "Review deck · full adder",
    "q": "How many inputs does a full adder have?",
    "opts": [
      {
        "t": "2",
        "why": "Two inputs describes a half adder, which cannot take a carry in."
      },
      {
        "t": "3",
        "why": ""
      },
      {
        "t": "4",
        "why": "A fourth input would be a second carry in, which no standard adder has."
      },
      {
        "t": "1",
        "why": "A single input cannot add anything."
      }
    ],
    "a": 1,
    "why": "A full adder takes A, B and the carry in Cin, and produces Sum and Carry out. Two half adders plus an OR gate make one.",
    "id": 33
  },
  {
    "topic": "Combinational",
    "diff": "medium",
    "src": "Review deck · multiplexer",
    "q": "How many select lines does an 8-input multiplexer need?",
    "opts": [
      {
        "t": "2",
        "why": "Two select lines address only 4 inputs."
      },
      {
        "t": "3",
        "why": ""
      },
      {
        "t": "4",
        "why": "Four select lines address 16 inputs."
      },
      {
        "t": "8",
        "why": "One select line per input would defeat the purpose of a multiplexer."
      }
    ],
    "a": 1,
    "why": "n select lines choose among 2^n inputs, so 8 inputs need 3 select lines (2^3 = 8).",
    "id": 34
  },
  {
    "topic": "Combinational",
    "diff": "medium",
    "src": "Sheet 1 · decoder",
    "q": "How many outputs does a decoder with n inputs have?",
    "opts": [
      {
        "t": "n",
        "why": "That would give no selection at all; each input combination needs its own output."
      },
      {
        "t": "n^2",
        "why": "Squaring the inputs is not how a decoder works."
      },
      {
        "t": "2^n",
        "why": ""
      },
      {
        "t": "2n",
        "why": "Twice the inputs is not enough for every combination."
      }
    ],
    "a": 2,
    "why": "A decoder turns each of the 2^n input combinations into one active output line, which is why a 3-to-8 decoder has three inputs and eight outputs.",
    "id": 35
  },
  {
    "topic": "Combinational",
    "diff": "easy",
    "src": "Sheet 1 · comparator",
    "q": "What does a magnitude comparator do?",
    "opts": [
      {
        "t": "It adds two binary numbers",
        "why": "Adding is the job of an adder."
      },
      {
        "t": "It converts binary to decimal",
        "why": "Conversion is a code conversion, not a comparison."
      },
      {
        "t": "It stores the larger number",
        "why": "A comparator reports a result; it does not store data."
      },
      {
        "t": "It compares two binary numbers and says which is larger or whether they are equal",
        "why": ""
      }
    ],
    "a": 3,
    "why": "A comparator takes two numbers and sets one of three outputs: A > B, A = B or A < B.",
    "id": 36
  },
  {
    "topic": "Sequential",
    "diff": "medium",
    "src": "Flip-flops deck · latch vs flip-flop",
    "q": "What separates a flip-flop from a latch?",
    "opts": [
      {
        "t": "A flip-flop has no clock and a latch does",
        "why": "That is the wrong way round."
      },
      {
        "t": "A flip-flop is made only of OR gates",
        "why": "Flip-flops are built from NAND or NOR latches, not OR gates alone."
      },
      {
        "t": "A flip-flop is clocked and changes only at a clock edge",
        "why": ""
      },
      {
        "t": "A flip-flop cannot store a bit",
        "why": "Storing one bit is exactly what a flip-flop does."
      }
    ],
    "a": 2,
    "why": "A latch is level-sensitive: it is transparent while enabled. A flip-flop adds clocking and changes state only on the chosen clock edge, which makes it predictable in synchronous circuits.",
    "id": 37
  },
  {
    "topic": "Sequential",
    "diff": "medium",
    "src": "Flip-flops deck · JK flip-flop",
    "q": "What does a JK flip-flop do when both J and K are 1?",
    "opts": [
      {
        "t": "It toggles its output on each clock edge",
        "why": ""
      },
      {
        "t": "It holds its previous state",
        "why": "Holding happens when J and K are both 0."
      },
      {
        "t": "It sets the output to 1",
        "why": "Setting happens when J is 1 and K is 0."
      },
      {
        "t": "It resets the output to 0",
        "why": "Resetting happens when J is 0 and K is 1."
      }
    ],
    "a": 0,
    "why": "J = K = 1 is the toggle condition, the state the SR flip-flop cannot handle. That is why JK is used in counters.",
    "id": 38
  },
  {
    "topic": "Sequential",
    "diff": "medium",
    "src": "Flip-flops deck · shift register",
    "q": "What does a shift register do on each clock pulse?",
    "opts": [
      {
        "t": "It moves its bits one position along",
        "why": ""
      },
      {
        "t": "It adds the bits together",
        "why": "Adding is arithmetic; a shift register only moves bits."
      },
      {
        "t": "It clears every bit",
        "why": "Clearing is a separate reset input."
      },
      {
        "t": "It converts the bits to decimal",
        "why": "A shift register stores and moves bits; it does not convert them."
      }
    ],
    "a": 0,
    "why": "Each clock pulse shifts the stored bits one place, so data enters at one end and leaves at the other. That is how serial data becomes parallel data.",
    "id": 39
  },
  {
    "topic": "Sequential",
    "diff": "hard",
    "src": "Flip-flops deck · counters",
    "q": "How many states does a counter built from n flip-flops have?",
    "opts": [
      {
        "t": "n",
        "why": "The number of flip-flops is the number of bits, not the number of states."
      },
      {
        "t": "2n",
        "why": "Twice the flip-flops is not the state count."
      },
      {
        "t": "2^n",
        "why": ""
      },
      {
        "t": "n^2",
        "why": "Squaring the flip-flops does not describe the sequence."
      }
    ],
    "a": 2,
    "why": "n flip-flops hold n bits, so they can cycle through 2^n different states before repeating, giving a modulus of 2^n.",
    "id": 40
  }
];

const SUBJECTS = {
  "os": {
    "name": "Operating Systems",
    "subtitle": "Operating Systems · ICT306",
    "short": "OS",
    "eyebrow": "Final revision · 40 questions",
    "title": "Operating<br><span class=\"grad\">Systems</span>",
    "lead": "Forty questions drawn from the final exam, the mid exam, the 2026 sheets, the chapter summaries and the revision files. Answer wrong and the site tells you exactly why that answer is wrong, then hands you a full report at the end.",
    "topics": [
      "Foundations",
      "Structures",
      "Services & calls",
      "Processes",
      "Threads",
      "Scheduling"
    ],
    "sticker": "OS ✦",
  "foot": "Operating Systems · ICT306 · 2026/2027",
  "reviewTitle": "The six things the exam keeps asking"
  },
  "digital": {
    "name": "Digital Engineering",
    "subtitle": "Digital Engineering · Logic design",
    "short": "Digital",
    "eyebrow": "Full revision · 40 questions",
    "title": "Digital<br><span class=\"grad\">Engineering</span>",
    "lead": "Forty questions across number systems, binary arithmetic and complements, codes, logic gates, Boolean algebra, Karnaugh maps, combinational circuits and sequential circuits. Every wrong answer is explained, and a full report comes at the end.",
    "topics": [
      "Number systems",
      "Binary arithmetic",
      "Binary codes",
      "Logic gates",
      "Boolean algebra",
      "K-map",
      "Combinational",
      "Sequential"
    ],
    "sticker": "DE ✦",
  "foot": "Digital Engineering · 2026/2027",
  "reviewTitle": "The eight things the exam keeps asking"
  }
};
SUBJECTS.os.questions = OS_QUESTIONS;
SUBJECTS.digital.questions = DIGITAL_QUESTIONS;

window.OS_QUESTIONS = OS_QUESTIONS;
window.DIGITAL_QUESTIONS = DIGITAL_QUESTIONS;
window.SUBJECTS = SUBJECTS;
