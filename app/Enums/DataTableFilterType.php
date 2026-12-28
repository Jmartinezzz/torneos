<?php

namespace App\Enums;

enum DataTableFilterType: string
{
    case TEXT = 'text';
    case ENUM = 'enum';
    case DATE = 'date';
    case BOOLEAN = 'boolean';
}
