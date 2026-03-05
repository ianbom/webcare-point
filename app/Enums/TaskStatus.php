<?php

namespace App\Enums;

enum TaskStatus: string
{
    case Assigned = 'assigned';
    case Submitted = 'submitted';
    case Completed = 'completed';
    case Revision = 'revision';
}
